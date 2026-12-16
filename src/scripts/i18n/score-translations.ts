import { withTranslationScoreTrace, currentScoreTrace, publishTranslationScores } from "./langfuse-scores.ts";
import { renderPinsForScoring } from "./pins.ts";
import { createHash } from "node:crypto";
import { appendFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { spawn } from "node:child_process";
import "dotenv/config";
import matter from "gray-matter";
import { generateText } from "./ai-sdk.ts";
import { createOpenRouterChatModel, resolveLlmConfig } from "./core/model-config.ts";
import { jsonrepair } from "jsonrepair";
import { ACTIVE_LOCALES, LOCALE_LABELS, type ActiveLocale } from "../../shared/i18n.ts";
import {
  collectSourcePostSlugs,
  parseActiveLocales,
} from "./corpus-inventory.ts";
import {
  getPostPaths,
  optionalString,
  parseArgs,
  parseList,
  relativeToRepo,
} from "./utils.ts";
import { cachedUserMessage, plainUserMessage, usageFromResult } from "./llm-telemetry.ts";
import { estimateTokenCost } from "./translation-costs.ts";
import { deriveJudgeConfidence, type JudgeConfidenceLevel, type JudgeIssueCounts } from "./judge-utils.ts";
import { normalizeModelId } from "./model-id.ts";

type ScoreKey =
  | "readability"
  | "technicalAccuracy"
  | "coherence"
  | "relevance"
  | "translationQuality";

type TranslationTask = {
  slug: string;
  locale: ActiveLocale;
};

type ScoreMap = Record<ScoreKey, number>;

type ScoreResponse = {
  scores: ScoreMap;
  analysis: string;
  strengths: string[];
  issues: Array<{
    severity: "low" | "medium" | "high";
    category: ScoreKey | "mdx" | "style" | "terminology";
    note: string;
    excerpt?: string;
  }>;
  recommendation: "accept" | "polish" | "retranslate";
};

type ScoredTranslationRecord = {
  langfuseTraceId?: string;
  langfuseObservationId?: string;
  event: string;
  isoDate: string;
  at: string;
  slug: string;
  locale: ActiveLocale;
  judgeModel: string;
  translationModel: string;
  sourcePath: string;
  targetPath: string;
  reportPath?: string;
  hash: string;
  sourceHash: string;
  translationHash: string;
  scores: ScoreMap;
  overallScore: number;
  recommendation: ScoreResponse["recommendation"];
  confidence: JudgeConfidenceLevel;
  confidenceScore: number;
  confidenceSignals: string[];
  issueCounts: JudgeIssueCounts;
  stats: {
    source: ReturnType<typeof collectStats>;
    translation: ReturnType<typeof collectStats>;
    ratios: ReturnType<typeof getStatsRatios>;
    prompt: {
      sourceCharsIncluded: number;
      translationCharsIncluded: number;
      sourceTruncated: boolean;
      translationTruncated: boolean;
    };
  };
  costs: {
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
    providerCostUsd?: number;
    providerUpstreamCostUsd?: number;
    durationMs: number;
    inputUsd: number;
    outputUsd: number;
    totalUsd: number;
    pricingSource: string;
  };
};

const DEFAULT_MODEL = "openrouter/anthropic/claude-haiku-5.5";
// Fixed seed so repeat runs over unchanged content reproduce. Providers treat
// seed as best-effort, not a guarantee, but it removes the avoidable variance.
const JUDGE_SEED = 20260913;
const DEFAULT_TASK_CONCURRENCY = 16;
const DEFAULT_TIMEOUT_MS = 200_000;
const DEFAULT_MAX_SOURCE_CHARS = 120_000;
const DEFAULT_MAX_TRANSLATION_CHARS = 120_000;
const GLOBAL_LOG_PATH = join(process.cwd(), "reports/translations-log.jsonl");

const options = parseArgs();
const model = optionalString(options, "model") ?? DEFAULT_MODEL;
const timeoutMs = parsePositiveInteger(optionalString(options, "timeout-ms"), DEFAULT_TIMEOUT_MS, "timeout-ms");
const taskConcurrency = parsePositiveInteger(optionalString(options, "task-concurrency"), DEFAULT_TASK_CONCURRENCY, "task-concurrency");
const maxSourceChars = parsePositiveInteger(optionalString(options, "max-source-chars"), DEFAULT_MAX_SOURCE_CHARS, "max-source-chars");
const maxTranslationChars = parsePositiveInteger(optionalString(options, "max-translation-chars"), DEFAULT_MAX_TRANSLATION_CHARS, "max-translation-chars");
const shouldDryRun = options["dry-run"] === true;
const isTaskWorker = options["task-worker"] === true;
const shouldOverwrite = options.overwrite === true;
const limit = parseOptionalPositiveInteger(optionalString(options, "limit"), "limit");
const outputLogPath = optionalString(options, "log") ?? GLOBAL_LOG_PATH;
// Override the per-model reasoning floor, to compare judge depth against cost.
const reasoningEffortOverride = optionalString(options, "reasoning-effort");
const requestedSlug = optionalString(options, "slug");
const requestedSlugs = parseList(optionalString(options, "slugs"), requestedSlug == null ? [] : [requestedSlug]);
const slugs = requestedSlugs.length > 0 ? requestedSlugs : getAllPostSlugs();
const locales = getRequestedLocales();

validateScoringModel(model);

if (isTaskWorker) {
  if (slugs.length !== 1 || locales.length !== 1) {
    throw new Error("--task-worker requires exactly one --slug and one --locale.");
  }
  await processTask({ slug: slugs[0], locale: locales[0] });
} else {
  await processTasks(getScoreTasks());
}

async function processTasks(tasks: TranslationTask[]) {
  const limitedTasks = limit == null ? tasks : tasks.slice(0, limit);

  if (shouldDryRun) {
    console.log(`Translation score tasks:`);
    for (const task of limitedTasks) {
      console.log(`- ${task.locale}/${task.slug}`);
    }
    console.log(`\nJudge model: ${model}`);
    console.log(`Concurrency: ${taskConcurrency}`);
    console.log(`Log: ${relativeToRepo(outputLogPath)}`);
    return;
  }

  console.log(`Found ${limitedTasks.length} translation score task(s).`);
  console.log(`Processing with concurrency ${taskConcurrency}.`);

  if (limitedTasks.length === 1) {
    await processTask(limitedTasks[0]);
    return;
  }

  const failures: string[] = [];
  await mapLimit(limitedTasks, taskConcurrency, async (task, index) => {
    console.log(`\n[${index + 1}/${limitedTasks.length}] queued ${task.locale}/${task.slug}`);
    try {
      await runTaskWorker(task);
    } catch (error) {
      failures.push(`${task.locale}/${task.slug}: ${error instanceof Error ? error.message : String(error)}`);
    }
  });

  if (failures.length > 0) {
    throw new Error([
      `${failures.length} translation score task(s) failed:`,
      ...failures.map((failure) => `- ${failure}`),
    ].join("\n"));
  }
}

async function processTask(task: TranslationTask) {
  return withTranslationScoreTrace(
    {
      slug: task.slug,
      locale: task.locale,
      judgeModel: model,
      scorer: "score-translations",
    },
    async () => {
      const paths = getPostPaths(task.slug, task.locale);
      if (!existsSync(paths.targetPath)) {
        console.log(`Skipping missing translation ${task.locale}/${task.slug}`);
        return;
      }

      const reportDir = paths.reportDir;
      const sourceText = readFileSync(paths.sourcePath, "utf8");
      const translationText = readFileSync(paths.targetPath, "utf8");
      const sourceHash = hashText(sourceText);
      const translationHash = hashText(translationText);
      const combinedHash = hashText(
        `${sourceHash}:${translationHash}:${model}`,
      );
      const existingScore = readExistingScore(
        outputLogPath,
        task,
        model,
        combinedHash,
      );
      if (existingScore?.hash === combinedHash && !shouldOverwrite) {
        console.log(
          `Skipping current score for ${task.locale}/${task.slug}. Pass --overwrite to rescore.`,
        );
        return;
      }

      const sourceStats = collectStats(sourceText);
      const translationStats = collectStats(translationText);
      const startedAt = Date.now();
      const response = await scoreTranslation({
        slug: task.slug,
        locale: task.locale,
        sourceText,
        translationText,
        sourceStats,
        translationStats,
        pinnedAdaptations: renderPinsForScoring({
          sourcePath: paths.sourcePath,
          sourceRaw: sourceText,
          locale: task.locale,
          candidate: translationText,
        }),
      });
      const durationMs = Date.now() - startedAt;
      const telemetry = usageFromResult(
        response.usage,
        durationMs,
        response.providerMetadata,
      );
      const cost = estimateTokenCost(
        model,
        telemetry.inputTokens,
        telemetry.outputTokens,
        telemetry.cacheReadTokens,
        {
          providerCostUsd: telemetry.providerCostUsd,
        },
      );
      const overallScore = averageScore(response.parsed.scores);
      const issueCounts = countScoreIssues(response.parsed.issues);
      const confidence = deriveJudgeConfidence({
        overallScore,
        highIssueCount: issueCounts.high,
        mediumIssueCount: issueCounts.medium,
        lowIssueCount: issueCounts.low,
        judgeCount: 1,
        publishReady: response.parsed.recommendation === "accept",
        judgeModel: model,
      });
      const generatedAt = new Date();
      const trace = currentScoreTrace();
      const record: ScoredTranslationRecord = {
        ...(trace
          ? {
              langfuseTraceId: trace.traceId,
              langfuseObservationId: trace.observationId,
            }
          : {}),
        event: "translation_scored",
        isoDate: generatedAt.toISOString().slice(0, 10),
        at: generatedAt.toISOString(),
        slug: task.slug,
        locale: task.locale,
        judgeModel: model,
        translationModel:
          findTranslationModel(reportDir, task, translationHash) ?? "unknown",
        sourcePath: relativeToRepo(paths.sourcePath),
        targetPath: relativeToRepo(paths.targetPath),
        hash: combinedHash,
        sourceHash,
        translationHash,
        scores: response.parsed.scores,
        overallScore,
        recommendation: response.parsed.recommendation,
        confidence: confidence.level,
        confidenceScore: confidence.score,
        confidenceSignals: confidence.signals,
        issueCounts: confidence.issueCounts,
        stats: {
          source: sourceStats,
          translation: translationStats,
          ratios: getStatsRatios(sourceStats, translationStats),
          prompt: {
            sourceCharsIncluded: trimForPrompt(sourceText, maxSourceChars)
              .length,
            translationCharsIncluded: trimForPrompt(
              translationText,
              maxTranslationChars,
            ).length,
            sourceTruncated: sourceText.length > maxSourceChars,
            translationTruncated: translationText.length > maxTranslationChars,
          },
        },
        costs: {
          inputTokens: telemetry.inputTokens,
          outputTokens: telemetry.outputTokens,
          cacheReadTokens: telemetry.cacheReadTokens,
          cacheWriteTokens: telemetry.cacheWriteTokens,
          providerCostUsd: telemetry.providerCostUsd,
          providerUpstreamCostUsd: telemetry.providerUpstreamCostUsd,
          durationMs: telemetry.durationMs,
          inputUsd: roundMoney(cost.inputUsd),
          outputUsd: roundMoney(cost.outputUsd),
          totalUsd: roundMoney(cost.totalUsd),
          pricingSource: cost.pricingSource,
        },
      };

      const logRecord = toTranslationLogRecord(record);
      appendJsonl(outputLogPath, logRecord);
      appendJsonl(
        join(dirname(reportDir), "judgements.jsonl"),
        toJudgementScoreRecord(record, response.parsed),
      );
      await publishTranslationScores(logRecord);

      console.log(
        [
          `Scored ${task.locale}/${task.slug}: ${overallScore.toFixed(1)}/100 (${response.parsed.recommendation}, ${confidence.level} confidence)`,
          `- Log: ${relativeToRepo(outputLogPath)}`,
        ].join("\n"),
      );
    },
  );
}

async function scoreTranslation({
  slug,
  locale,
  sourceText,
  translationText,
  sourceStats,
  translationStats,
  pinnedAdaptations,
}: {
  slug: string;
  locale: ActiveLocale;
  sourceText: string;
  translationText: string;
  pinnedAdaptations?: string;
  sourceStats: ReturnType<typeof collectStats>;
  translationStats: ReturnType<typeof collectStats>;
}) {
  const language = LOCALE_LABELS[locale];
  const contract = [
    "Return strict JSON only. No markdown fences.",
    "",
    "Use 0-100 integer scores for:",
    "- readability: native flow, idiom, sentence clarity, reader comfort",
    "- technicalAccuracy: preserves technical meaning, code-adjacent nuance, warnings, constraints",
    "- coherence: consistent terminology, argument flow, section continuity",
    "- relevance: no hallucinated content, no omissions of important source ideas, no off-topic drift",
    "- translationQuality: natural target-language translation while preserving Dan's direct technical voice",
    "",
    "Be strict. Penalize untranslated reader-facing prose, broken MDX, mistranslated technical terms, and softened security/AI claims.",
    "Penalize same-page heading links whose #fragment still points at an English heading ID after the heading text was translated; correct localized heading links should target the translated heading slug.",
    "Do not penalize preserved code blocks, file paths, URLs, import paths, API names, or inline code.",
    "If the source/translation was truncated in the prompt, score only the visible material and mention that limitation.",
    "",
    "Required JSON shape:",
    JSON.stringify({
      scores: {
        readability: 0,
        technicalAccuracy: 0,
        coherence: 0,
        relevance: 0,
        translationQuality: 0,
      },
      analysis: "2-5 sentence locale-specific assessment.",
      strengths: ["specific strength"],
      issues: [
        {
          severity: "low",
          category: "readability",
          note: "specific issue",
          excerpt: "short excerpt if useful",
        },
      ],
      recommendation: "accept",
    }),
    "",
  ].join("\n");
  const sourceContext = [
    "",
    "# English source MDX",
    "```mdx",
    trimForPrompt(sourceText, maxSourceChars),
    "```",
    "",
  ].join("\n");
  const task = [
    `Score the ${language} translation for DanLevy.net article slug "${slug}".`,
    "# Local structural stats",
    JSON.stringify({ sourceStats, translationStats, ratios: getStatsRatios(sourceStats, translationStats) }, null, 2),
    `# ${language} translation MDX`,
    "```mdx",
    trimForPrompt(translationText, maxTranslationChars),
    "```",
  ].join("\n");

  const startedAt = Date.now();
  // Judging must be as reproducible as we can make it: greedy decoding, a fixed
  // seed, and the lowest reasoning effort each model accepts. `openai/<model>`
  // routes first-party; `openrouter/...` keeps going through OpenRouter.
  const llmConfig = resolveLlmConfig(model, {
    reasoningEffort: judgeReasoningEffort(model),
    maxTokens: judgeMaxOutputTokens(model),
    timeoutMs,
  });
  const result = await generateText({
    model: createOpenRouterChatModel(llmConfig),
    system: [
      "You are a strict technical translation quality analyst.",
      "You understand MDX, code-heavy articles, technical quizzes, and localization quality.",
      "Return parseable JSON only.",
    ].join(" "),
    messages: [
      cachedUserMessage(contract),
      cachedUserMessage(sourceContext),
      ...(pinnedAdaptations == null ? [] : [cachedUserMessage([
        "# Pinned adaptations",
        "The author has fixed how these expressions land in this locale. Following a pin is correct even where it departs from the literal English; ignoring one is a translationQuality issue.",
        pinnedAdaptations,
      ].join("\n"))]),
      plainUserMessage(task),
    ],
    // gpt-5.x reasoning models reject temperature/top_p; resolveLlmConfig
    // returns undefined for those and the AI SDK omits the field.
    ...(llmConfig.temperature == null ? {} : { temperature: 0, topP: 1 }),
    ...(model.includes("gpt-6.1-sol") ? {} : { seed: JUDGE_SEED }),
    maxOutputTokens: judgeMaxOutputTokens(model),
    timeout: { totalMs: timeoutMs },
    providerOptions: withDeterministicRouting(llmConfig.providerOptions),
  });

  return {
    parsed: normalizeScoreResponse(parseScoreJson(result.text)),
    rawText: result.text,
    usage: result.usage,
    providerMetadata: result.providerMetadata,
    durationMs: Date.now() - startedAt,
  };
}

// OpenRouter load-balances across backends, and a different backend ignores our
// seed and re-rolls the score. Pin to one provider that honors seed/temperature
// so repeat runs land on the same machine.
function withDeterministicRouting<T extends Record<string, any>>(providerOptions: T): T {
  const openrouter = providerOptions.openrouter as Record<string, unknown> | undefined;
  if (openrouter == null) return providerOptions;
  return {
    ...providerOptions,
    openrouter: {
      ...openrouter,
      provider: {
        require_parameters: true,
        allow_fallbacks: false,
        sort: "price",
      },
    },
  };
}

// Lowest reasoning effort each judge accepts, to cut sampling variance.
// Gemini 3 supports "minimal"; gpt-5.6 rejects "minimal" but supports "none".
// Reasoning tokens are billed against maxOutputTokens. At medium/high effort a
// 2500 budget gets fully consumed by thinking and the model returns empty text,
// so give the deeper settings room to actually answer.
function judgeMaxOutputTokens(modelId: string) {
  const effort = judgeReasoningEffort(modelId);
  // Observed non-reasoning judge output runs 700-1600 tokens, so 2500 left almost
  // no headroom and truncated responses surfaced as JSON parse failures.
  return effort === "high" || effort === "medium" ? 12_000 : 6000;
}

function judgeReasoningEffort(modelId: string) {
  if (reasoningEffortOverride != null) return reasoningEffortOverride;
  if (modelId.includes("gemini-3.8")) return "low";
  if (modelId.includes("gemini-3") || modelId.includes("glm-5")) return "minimal";
  if (modelId.includes("gpt-5.6")) return "none";
  return "low";
}

function getScoreTasks() {
  return slugs.flatMap((slug) =>
    locales
      .filter((locale) => {
        try {
          return existsSync(getPostPaths(slug, locale).targetPath);
        } catch {
          return false;
        }
      })
      .map((locale) => ({ slug, locale })),
  );
}

function getRequestedLocales() {
  const requestedLocale = optionalString(options, "locale");
  const values = parseList(optionalString(options, "locales"), requestedLocale == null ? [...ACTIVE_LOCALES] : [requestedLocale]);
  return parseActiveLocales(values, "--locale/--locales");
}

function getAllPostSlugs() {
  return collectSourcePostSlugs().sort((a, b) => b.localeCompare(a));
}

function readExistingScore(
  path: string,
  task: TranslationTask,
  scoringModel: string,
  hash: string,
): { hash?: string } | undefined {
  if (!existsSync(path)) return undefined;

  try {
    const matchingRow = readFileSync(path, "utf8")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean)
      .reverse()
      .find((line) => {
        try {
          const parsed = JSON.parse(line) as Record<string, unknown>;
          return parsed.event === "translation_scored"
            && parsed.slug === task.slug
            && parsed.locale === task.locale
            && (parsed.judgeModel === scoringModel || parsed.model === scoringModel)
            && parsed.hash === hash;
        } catch {
          return false;
        }
      });
    return matchingRow == null ? undefined : { hash };
  } catch {
    return {};
  }
}

function runTaskWorker(task: TranslationTask) {
  const args = [
    "run",
    "i18n:score",
    "--",
    "--task-worker",
    "--slug",
    task.slug,
    "--locale",
    task.locale,
    "--model",
    model,
    "--timeout-ms",
    String(timeoutMs),
    "--max-source-chars",
    String(maxSourceChars),
    "--max-translation-chars",
    String(maxTranslationChars),
    "--log",
    outputLogPath,
    ...(reasoningEffortOverride == null ? [] : ["--reasoning-effort", reasoningEffortOverride]),
    ...optionalFlag("--overwrite", shouldOverwrite),
  ];

  return new Promise<void>((resolve, reject) => {
    const child = spawn("bun", args, {
      cwd: process.cwd(),
      stdio: "inherit",
    });

    child.on("error", reject);
    child.on("exit", (code, signal) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(`worker exited with ${signal ?? `code ${code}`}`));
    });
  });
}

async function mapLimit<T>(
  items: T[],
  maxConcurrency: number,
  worker: (item: T, index: number) => Promise<void>,
) {
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      await worker(items[index], index);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(maxConcurrency, items.length) }, () => runWorker()),
  );
}

function parseScoreJson(text: string): unknown {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    return JSON.parse(jsonrepair(cleaned));
  }
}

function normalizeScoreResponse(value: unknown): ScoreResponse {
  if (value == null || typeof value !== "object") {
    throw new Error(`Score response was not an object: ${JSON.stringify(value)}`);
  }
  const record = value as Record<string, unknown>;
  const rawScores = record.scores;
  if (rawScores == null || typeof rawScores !== "object") {
    throw new Error(`Score response did not include scores: ${JSON.stringify(value)}`);
  }

  const scoreRecord = rawScores as Record<string, unknown>;
  const scores: ScoreMap = {
    readability: normalizeScore(scoreRecord.readability, "readability"),
    technicalAccuracy: normalizeScore(scoreRecord.technicalAccuracy, "technicalAccuracy"),
    coherence: normalizeScore(scoreRecord.coherence, "coherence"),
    relevance: normalizeScore(scoreRecord.relevance, "relevance"),
    translationQuality: normalizeScore(scoreRecord.translationQuality, "translationQuality"),
  };

  return {
    scores,
    analysis: stringValue(record.analysis) ?? "No analysis returned.",
    strengths: stringArray(record.strengths),
    issues: normalizeIssues(record.issues),
    recommendation: normalizeRecommendation(record.recommendation),
  };
}

function normalizeScore(value: unknown, key: string) {
  const score = typeof value === "number" ? value : Number(value);
  if (!Number.isFinite(score)) {
    throw new Error(`Score "${key}" must be numeric. Received ${JSON.stringify(value)}.`);
  }
  return Math.max(0, Math.min(100, Math.round(score)));
}

function normalizeIssues(value: unknown): ScoreResponse["issues"] {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item): item is Record<string, unknown> => item != null && typeof item === "object")
    .map((item) => ({
      severity: normalizeSeverity(item.severity),
      category: normalizeIssueCategory(item.category),
      note: stringValue(item.note) ?? "Unspecified issue.",
      excerpt: stringValue(item.excerpt),
    }));
}

function normalizeSeverity(value: unknown): "low" | "medium" | "high" {
  return value === "high" || value === "medium" || value === "low" ? value : "medium";
}

function normalizeIssueCategory(value: unknown): ScoreResponse["issues"][number]["category"] {
  const categories = new Set(["readability", "technicalAccuracy", "coherence", "relevance", "translationQuality", "mdx", "style", "terminology"]);
  return typeof value === "string" && categories.has(value)
    ? value as ScoreResponse["issues"][number]["category"]
    : "translationQuality";
}

function normalizeRecommendation(value: unknown): ScoreResponse["recommendation"] {
  return value === "accept" || value === "polish" || value === "retranslate" ? value : "polish";
}

function countScoreIssues(issues: ScoreResponse["issues"]): JudgeIssueCounts {
  return {
    high: issues.filter((issue) => issue.severity === "high").length,
    medium: issues.filter((issue) => issue.severity === "medium").length,
    low: issues.filter((issue) => issue.severity === "low").length,
  };
}

function collectStats(text: string) {
  const parsed = safeMatter(text);
  const body = parsed.content;
  const frontmatter = parsed.data;

  return {
    bytes: Buffer.byteLength(text, "utf8"),
    chars: text.length,
    words: countWords(body),
    paragraphs: body.split(/\n{2,}/).filter((part) => part.trim().length > 0).length,
    headings: (body.match(/^#{1,6}\s+/gm) ?? []).length,
    codeFences: (body.match(/^```/gm) ?? []).length / 2,
    inlineCodeSpans: (body.match(/`[^`\n]+`/g) ?? []).length,
    markdownLinks: (body.match(/\[[^\]]+\]\([^)]+\)/g) ?? []).length,
    images: (body.match(/!\[[^\]]*]\([^)]+\)/g) ?? []).length,
    imports: (text.match(/^import\s.+$/gm) ?? []).length,
    challengeComponents: (text.match(/<Challenge\b/g) ?? []).length,
    frontmatterKeys: Object.keys(frontmatter).sort(),
  };
}

function safeMatter(text: string) {
  try {
    return matter(text);
  } catch {
    return { content: text, data: {} as Record<string, unknown> };
  }
}

function getStatsRatios(
  sourceStats: ReturnType<typeof collectStats>,
  translationStats: ReturnType<typeof collectStats>,
) {
  return {
    chars: ratio(translationStats.chars, sourceStats.chars),
    words: ratio(translationStats.words, sourceStats.words),
    paragraphs: ratio(translationStats.paragraphs, sourceStats.paragraphs),
    codeFencesDelta: translationStats.codeFences - sourceStats.codeFences,
    challengeComponentsDelta: translationStats.challengeComponents - sourceStats.challengeComponents,
    markdownLinksDelta: translationStats.markdownLinks - sourceStats.markdownLinks,
    imagesDelta: translationStats.images - sourceStats.images,
  };
}

function findTranslationModel(reportDir: string, task: TranslationTask, translationHash: string) {
  const rows = [
    ...readJsonlRows(join(dirname(reportDir), "candidates.jsonl")),
    ...readJsonlRows(join(reportDir, "candidates.jsonl")),
  ]
    .filter((row) => row.locale === task.locale)
    .reverse();

  const match = rows.find((row) => (
    row.outputHash === translationHash
    || row.translationHash === translationHash
  ));
  const model = match == null
    ? undefined
    : stringValue(match.translationModel) ?? stringValue(match.model);
  const selectedModel = model ?? readSelectedJudgeModel(reportDir);

  return selectedModel == null ? undefined : normalizeModelId(selectedModel);
}

function readSelectedJudgeModel(reportDir: string) {
  const judgePath = join(reportDir, "judge.json");
  if (!existsSync(judgePath)) return undefined;

  try {
    const parsed = JSON.parse(readFileSync(judgePath, "utf8")) as Record<string, unknown>;
    return stringValue(parsed.translationModel) ?? stringValue(parsed.selectedModel);
  } catch {
    return undefined;
  }
}

function readJsonlRows(path: string) {
  if (!existsSync(path)) return [];
  return readFileSync(path, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .flatMap((line) => {
      try {
        return [JSON.parse(line) as Record<string, unknown>];
      } catch {
        return [];
      }
    });
}

function toTranslationLogRecord(record: ScoredTranslationRecord) {
  return {
    langfuseTraceId: record.langfuseTraceId,
    langfuseObservationId: record.langfuseObservationId,
    event: record.event,
    isoDate: record.isoDate,
    at: record.at,
    slug: record.slug,
    locale: record.locale,
    judgeModel: record.judgeModel,
    translationModel: record.translationModel,
    sourcePath: record.sourcePath,
    targetPath: record.targetPath,
    reportPath: record.reportPath,
    hash: record.hash,
    sourceHash: record.sourceHash,
    translationHash: record.translationHash,
    readability: record.scores.readability,
    technicalAccuracy: record.scores.technicalAccuracy,
    coherence: record.scores.coherence,
    relevance: record.scores.relevance,
    translationQuality: record.scores.translationQuality,
    overallScore: record.overallScore,
    recommendation: record.recommendation,
    confidence: record.confidence,
    confidenceScore: record.confidenceScore,
    confidenceSignals: record.confidenceSignals,
    highIssueCount: record.issueCounts.high,
    mediumIssueCount: record.issueCounts.medium,
    lowIssueCount: record.issueCounts.low,
    sourceChars: record.stats.source.chars,
    translationChars: record.stats.translation.chars,
    sourceWords: record.stats.source.words,
    translationWords: record.stats.translation.words,
    sourceParagraphs: record.stats.source.paragraphs,
    translationParagraphs: record.stats.translation.paragraphs,
    charRatio: record.stats.ratios.chars,
    wordRatio: record.stats.ratios.words,
    paragraphRatio: record.stats.ratios.paragraphs,
    codeFencesDelta: record.stats.ratios.codeFencesDelta,
    challengeComponentsDelta: record.stats.ratios.challengeComponentsDelta,
    markdownLinksDelta: record.stats.ratios.markdownLinksDelta,
    imagesDelta: record.stats.ratios.imagesDelta,
    sourceTruncated: record.stats.prompt.sourceTruncated,
    translationTruncated: record.stats.prompt.translationTruncated,
    inputTokens: record.costs.inputTokens,
    outputTokens: record.costs.outputTokens,
    cacheReadTokens: record.costs.cacheReadTokens,
    cacheWriteTokens: record.costs.cacheWriteTokens,
    providerCostUsd: record.costs.providerCostUsd,
    providerUpstreamCostUsd: record.costs.providerUpstreamCostUsd,
    durationMs: record.costs.durationMs,
    totalUsd: record.costs.totalUsd,
    pricingSource: record.costs.pricingSource,
  };
}

function toJudgementScoreRecord(record: ScoredTranslationRecord, response: ScoreResponse) {
  return {
    langfuseTraceId: record.langfuseTraceId,
    langfuseObservationId: record.langfuseObservationId,
    event: "score",
    scoreSource: "scorer",
    isoDate: record.isoDate,
    at: record.at,
    slug: record.slug,
    locale: record.locale,
    judgeModel: record.judgeModel,
    translationModel: record.translationModel,
    sourcePath: record.sourcePath,
    targetPath: record.targetPath,
    reportPath: record.reportPath,
    hash: record.hash,
    sourceHash: record.sourceHash,
    translationHash: record.translationHash,
    scores: record.scores,
    overallScore: record.overallScore,
    recommendation: record.recommendation,
    confidence: record.confidence,
    confidenceScore: record.confidenceScore,
    confidenceSignals: record.confidenceSignals,
    issueCounts: record.issueCounts,
    analysis: response.analysis,
    strengths: response.strengths,
    issues: response.issues,
    stats: record.stats,
    costs: record.costs,
  };
}

function averageScore(scores: ScoreMap) {
  return Object.values(scores).reduce((sum, score) => sum + score, 0) / Object.values(scores).length;
}

function trimForPrompt(text: string, maxChars: number) {
  if (text.length <= maxChars) return text;
  const half = Math.floor((maxChars - 160) / 2);
  return [
    text.slice(0, half),
    `\n\n[... ${text.length - (half * 2)} characters omitted from middle for scoring prompt budget ...]\n\n`,
    text.slice(-half),
  ].join("");
}

function countWords(text: string) {
  return (text.match(/[\p{L}\p{N}][\p{L}\p{N}'’-]*/gu) ?? []).length;
}

function ratio(numerator: number, denominator: number) {
  if (denominator === 0) return numerator === 0 ? 1 : null;
  return Number((numerator / denominator).toFixed(3));
}

function hashText(text: string) {
  return createHash("sha256").update(text).digest("hex");
}

function appendJsonl(path: string, data: Record<string, unknown>) {
  mkdirSync(dirname(path), { recursive: true });
  appendFileSync(path, `${JSON.stringify(data)}\n`, "utf8");
}

function parsePositiveInteger(value: string | undefined, fallback: number, name: string) {
  if (value == null) return fallback;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`--${name} must be a positive integer. Received "${value}".`);
  }
  return parsed;
}

function parseOptionalPositiveInteger(value: string | undefined, name: string) {
  if (value == null) return undefined;
  return parsePositiveInteger(value, 1, name);
}

// Cheap judges only. GPT models are allowed one at a time via this allowlist so
// the guard keeps blocking the expensive frontier tiers.
function validateScoringModel(modelId: string) {
  const allowedGptJudgeModels = [
    "openai/gpt-5.6-luna",
    "openrouter/openai/gpt-5.6-luna",
    "openai/gpt-5.6-sol",
    "openrouter/openai/gpt-5.6-sol",
    "openai/gpt-6.1-sol",
    "openrouter/openai/gpt-6.1-sol",
  ];
  if (allowedGptJudgeModels.includes(modelId)) return;

  const forbidden = modelId.includes("-fast")
    || modelId.startsWith("openai/")
    || modelId.startsWith("openrouter/openai/")
    || modelId.startsWith("openrouter/anthropic/");

  if (forbidden) {
    throw new Error(`Scoring model must be a cheap non-GPT/non-Anthropic, non-fast judge model. Received ${modelId}.`);
  }
}

function optionalFlag(name: string, enabled: boolean) {
  return enabled ? [name] : [];
}

function stringValue(value: unknown) {
  return typeof value === "string" && value.trim() !== "" ? value.trim() : undefined;
}

function stringArray(value: unknown) {
  return Array.isArray(value)
    ? value.map((item) => stringValue(item)).filter((item): item is string => item != null)
    : [];
}

function roundMoney(value: number) {
  return Number(value.toFixed(8));
}
