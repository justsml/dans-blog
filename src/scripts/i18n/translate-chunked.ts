/**
 * Chunked translation script for technical articles.
 *
 * Translates MDX articles in configurable chunks to stay within context
 * windows, reduce per-request cost, and improve translation quality by
 * giving the model bounded context.
 *
 * Usage:
 *   bun run i18n:translate:chunked -- --slug my-article --locale es --chunk 18p --model openrouter/qwen/qwen3.8-max
 *
 * Chunk formats:
 *   1p  = 1 paragraph per chunk
 *   5s  = 5 sentences per chunk
 *   1000t = ~1000 tokens per chunk
 *
 * Concept sheet flags (see concept-sheet.ts):
 *   --concept-sheet-model <model>  model that writes a missing sheet (default: --model)
 *   --refresh-concept-sheet        regenerate the cached sheet for this source+locale
 *   --no-concept-sheet             translate without a shared sheet
 *   --refresh-summary            regenerate this request's cached English article summary
 */

import { createHash } from "node:crypto";
import { readFileSync, existsSync, mkdirSync, writeFileSync, appendFileSync } from "node:fs";
import { dirname, join } from "node:path";
import "dotenv/config";
import matter from "gray-matter";
import { generateText } from "./ai-sdk.ts";
import { loadOrCreateSummary } from "./summary-cache.ts";
import { exitAfterFlush } from "./langfuse.ts";
import { resolveLlmConfig as resolveSharedLlmConfig, createOpenRouterChatModel, type ResolvedLlmConfig } from "./core/model-config.ts";
import {
  assertRunLock,
  parseArgs,
  optionalString,
  requireString,
  requireActiveLocale,
  getPostPaths,
  relativeToRepo,
} from "./utils.ts";
import {
  omitInheritedTranslatedFrontmatter,
  normalizeFrontmatterAssetPaths,
  normalizeLocalizedCandidateBody,
} from "./localized-mdx.ts";
import { SOURCE_HASH_KEY, hashPostSource } from "./source-hash.ts";
import {
  parseChunkSize,
  extractSegments,
  chunkSegments,
  reassembleChunks,
  type Chunk,
} from "./chunker.ts";
import { assertTranslationLength } from "./structural-validation.ts";
import {
  buildSystemPrompt,
  buildCachedChunkContextPrompt,
  buildDynamicChunkPrompt,
  buildSummaryPrompt,
} from "./prompts.ts";
import {
  promptProfileToTuning,
  resolvePromptProfile,
  type TranslationPromptTuning,
} from "../i18n-agent/prompt-profiles.ts";
import type { ActiveLocale } from "../../shared/i18n.ts";
import { LOCALE_LABELS } from "../../shared/i18n.ts";
import { parseQuiz, assembleQuiz } from "./quiz-parser.ts";
import { translateChallenge, generateQuizDescription } from "./quiz-translator.ts";
import { estimateTokenCost, safeModelPathName } from "./translation-costs.ts";
import { cachedText, usageFromResult, type TranslationTelemetry } from "./llm-telemetry.ts";
import { isTranslationOlderThanSource } from "./corpus-inventory.ts";
import {
  assertNoOutOfCreditMarker,
  isOutOfCreditError,
  recordOutOfCreditIssue,
} from "./out-of-credit.ts";
import {
  applyConceptSheetChallengeGroups,
  findUnusedConceptSheetTerms,
  loadOrCreateConceptSheet,
  renderConceptSheet,
  toConceptSheetRef,
  type ConceptSheet,
  type ConceptSheetRef,
  type ConceptSheetTerm,
} from "./concept-sheet.ts";
import { findOrphanedPins, findPinViolations, joinPromptBlocks, loadPins, renderPins } from "./pins.ts";

type LlmConfig = ResolvedLlmConfig;

const DEFAULT_REASONING_EFFORT = "low";
const DEFAULT_LLM_TIMEOUT_MS = 200_000;
const DEFAULT_CHUNK_SIZE = "18p";
const DEFAULT_PARALLEL_CHALLENGE_CALLS = 18;
const MAX_PARALLEL_CHALLENGE_CALLS = 32;
const DEFAULT_CHALLENGE_RETRIES = 2;
const MAX_CHALLENGE_RETRIES = 5;

function resolveLlmConfig(modelInput: string): LlmConfig {
  return resolveSharedLlmConfig(modelInput, {
    reasoningEffort: ["openrouter/deepseek/deepseek-v4.1-flash", "deepseek/deepseek-v4.1-flash", "openrouter/anthropic/claude-haiku-5.5", "anthropic/claude-haiku-5.5"].includes(modelInput) ? "none" : DEFAULT_REASONING_EFFORT,
    maxTokens: 16000,
    timeoutMs: DEFAULT_LLM_TIMEOUT_MS,
  });
}

interface Telemetry {
  model: string;
  chunkSize: string;
  totalChunks: number;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCacheReadTokens: number;
  totalCacheWriteTokens: number;
  providerCostUsd?: number;
  providerUpstreamCostUsd?: number;
  totalDurationMs: number;
  totalCostUsd: number;
  pricingSource: string;
  chunks: Array<{
    index: number;
    label?: string;
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens: number;
    cacheWriteTokens: number;
    providerCostUsd?: number;
    providerUpstreamCostUsd?: number;
    durationMs: number;
    costUsd: number;
  }>;
}

interface QuizReportOptions {
  slug: string;
  locale: ActiveLocale;
  concurrency: number;
  challengeRetries: number;
  runDir: string;
  timestamp: string;
  assertActiveRun: () => void;
}

interface QuizRunReporter {
  reportDir: string;
  timestamp: string;
  progressPath: string;
  writeJson(name: string, data: unknown): void;
  append(event: string, data: Record<string, unknown>): void;
}

let activeTelemetry: Telemetry | undefined;
let activeRunLabel = "translation";

function printTelemetryTotals(label: string, telemetry: Telemetry) {
  console.log(
    `${label}: ${telemetry.totalInputTokens} input, ${telemetry.totalOutputTokens} output, `
    + `${telemetry.totalCacheReadTokens} cache read, ${telemetry.totalCacheWriteTokens} cache write, `
    + `${telemetry.totalDurationMs}ms, $${telemetry.totalCostUsd.toFixed(6)} estimated`,
  );
}

function printInterruptedTotals() {
  if (activeTelemetry) {
    printTelemetryTotals(`\nInterrupted ${activeRunLabel}`, activeTelemetry);
  }
  void exitAfterFlush(130);
}

process.once("SIGINT", printInterruptedTotals);
process.once("SIGTERM", printInterruptedTotals);

function createQuizRunReporter(
  slug: string,
  locale: ActiveLocale,
  llmConfig: LlmConfig,
  concurrency: number,
  runDir: string,
  timestamp: string,
  assertActiveRun: () => void,
): QuizRunReporter {
  const reportDir = runDir;
  const progressPath = join(reportDir, "progress.jsonl");

  mkdirSync(reportDir, { recursive: true });

  const reporter: QuizRunReporter = {
    reportDir,
    timestamp,
    progressPath,
    writeJson(name, data) {
      assertActiveRun();
      writeFileSync(join(reportDir, `${name}.json`), JSON.stringify(data, null, 2), "utf8");
    },
    append(event, data) {
      assertActiveRun();
      appendFileSync(
        progressPath,
        JSON.stringify({
          event,
          slug,
          locale,
          model: llmConfig.modelId,
          concurrency,
          at: new Date().toISOString(),
          ...data,
        }) + "\n",
        "utf8",
      );
    },
  };

  reporter.writeJson("run", {
    slug,
    locale,
    model: llmConfig.modelId,
    reasoningEffort: llmConfig.reasoningEffort,
    ...(llmConfig.temperature == null ? {} : { temperature: llmConfig.temperature }),
    maxTokens: llmConfig.maxTokens,
    timeoutMs: llmConfig.timeoutMs,
    concurrency,
    runId: timestamp,
    startedAt: new Date().toISOString(),
    progressPath: relativeToRepo(progressPath),
  });
  reporter.append("run_started", {});

  return reporter;
}

function addTelemetry(
  telemetry: Telemetry,
  entry: {
    index: number;
    label?: string;
    inputTokens: number;
    outputTokens: number;
    cacheReadTokens?: number;
    cacheWriteTokens?: number;
    providerCostUsd?: number;
    providerUpstreamCostUsd?: number;
    durationMs: number;
  },
) {
  const cacheReadTokens = entry.cacheReadTokens ?? 0;
  const cacheWriteTokens = entry.cacheWriteTokens ?? 0;
  const cost = estimateTokenCost(telemetry.model, entry.inputTokens, entry.outputTokens, cacheReadTokens, {
    providerCostUsd: entry.providerCostUsd,
    cacheWriteTokens,
  });
  telemetry.chunks.push({ ...entry, cacheReadTokens, cacheWriteTokens, costUsd: cost.totalUsd });
  telemetry.totalInputTokens += entry.inputTokens;
  telemetry.totalOutputTokens += entry.outputTokens;
  telemetry.totalCacheReadTokens += cacheReadTokens;
  telemetry.totalCacheWriteTokens += cacheWriteTokens;
  telemetry.providerCostUsd = addOptionalNumber(telemetry.providerCostUsd, entry.providerCostUsd);
  telemetry.providerUpstreamCostUsd = addOptionalNumber(telemetry.providerUpstreamCostUsd, entry.providerUpstreamCostUsd);
  telemetry.totalDurationMs += entry.durationMs;
  telemetry.totalCostUsd += cost.totalUsd;
  if (telemetry.pricingSource === "unknown" && cost.pricingSource !== "unknown") {
    telemetry.pricingSource = cost.pricingSource;
  }
  return cost;
}

function createTelemetry(llmConfig: LlmConfig, chunkSize: string, totalChunks: number): Telemetry {
  return {
    model: llmConfig.modelId,
    chunkSize,
    totalChunks,
    totalInputTokens: 0,
    totalOutputTokens: 0,
    totalCacheReadTokens: 0,
    totalCacheWriteTokens: 0,
    providerCostUsd: undefined,
    providerUpstreamCostUsd: undefined,
    totalDurationMs: 0,
    totalCostUsd: 0,
    pricingSource: estimateTokenCost(llmConfig.modelId, 0, 0).pricingSource,
    chunks: [],
  };
}

function addOptionalNumber(current: number | undefined, value: number | undefined) {
  return value == null ? current : (current ?? 0) + value;
}

function createRunTimestamp() {
  return new Date().toISOString().replace(/[:.]/g, "-");
}

function resolveTranslationPromptTuning(
  locale: ActiveLocale,
  modelId: string,
  isQuiz: boolean,
  profileId: string | undefined,
  usePromptProfile: boolean,
) {
  if (!usePromptProfile) return undefined;
  return promptProfileToTuning(resolvePromptProfile({
    kind: "translation",
    locale,
    model: modelId,
    profileId,
    contentKind: isQuiz ? "quiz" : "article",
  }));
}

function appendPromptProfile(base: string, append: string | undefined, label: string) {
  if (append == null || append.trim() === "") return base;
  return [base.trim(), "", `${label}:`, append.trim()].join("\n");
}

function hashText(text: string) {
  return createHash("sha256").update(text).digest("hex");
}

function appendJsonl(path: string, data: Record<string, unknown>) {
  mkdirSync(dirname(path), { recursive: true });
  appendFileSync(path, JSON.stringify(data) + "\n", "utf8");
}

function getCandidateRunPaths(
  slug: string,
  locale: ActiveLocale,
  modelId: string,
  timestamp: string,
) {
  const articleReportDir = join(process.cwd(), "reports/i18n", slug);
  const localeReportDir = join(articleReportDir, locale);
  const modelDir = join(localeReportDir, safeModelPathName(modelId));
  const runDir = join(modelDir, timestamp);

  return {
    rootDir: localeReportDir,
    articleReportDir,
    localeReportDir,
    modelDir,
    runDir,
    candidatePath: join(runDir, "candidate.mdx"),
    summaryPath: join(runDir, "summary.json"),
    runPath: join(runDir, "run.json"),
    usagePath: join(runDir, "usage.jsonl"),
    candidatesPath: join(articleReportDir, "candidates.jsonl"),
  };
}

function writeCandidateRun({
  slug,
  locale,
  sourcePath,
  targetPath,
  sourceRaw,
  finalOutput,
  telemetry,
  articleSummary,
  llmConfig,
  timestamp,
  chunkReportName,
  chunkReport,
  conceptSheet,
  conceptSheetUnusedTerms,
}: {
  slug: string;
  locale: ActiveLocale;
  sourcePath: string;
  targetPath: string;
  sourceRaw: string;
  finalOutput: string;
  telemetry: Telemetry;
  articleSummary: string;
  llmConfig: LlmConfig;
  timestamp: string;
  chunkReportName: string;
  chunkReport: string;
  conceptSheet?: ConceptSheetRef;
  conceptSheetUnusedTerms?: ConceptSheetTerm[];
}) {
  const paths = getCandidateRunPaths(slug, locale, llmConfig.modelId, timestamp);
  const sourceHash = hashText(sourceRaw);
  const outputHash = hashText(finalOutput);
  const createdAt = new Date().toISOString();
  const runId = `${safeModelPathName(llmConfig.modelId)}@${timestamp}`;

  mkdirSync(paths.runDir, { recursive: true });
  writeFileSync(paths.candidatePath, finalOutput, "utf8");
  writeFileSync(join(paths.runDir, chunkReportName), chunkReport, "utf8");

  for (const chunk of telemetry.chunks) {
    appendJsonl(paths.usagePath, {
      runId,
      slug,
      locale,
      model: llmConfig.modelId,
      createdAt,
      ...(conceptSheet == null ? {} : { conceptSheetHash: conceptSheet.hash }),
      ...chunk,
    });
  }

  const summary = {
    runId,
    slug,
    locale,
    model: llmConfig.modelId,
    modelPath: safeModelPathName(llmConfig.modelId),
    createdAt,
    sourcePath: relativeToRepo(sourcePath),
    targetPath: relativeToRepo(targetPath),
    candidatePath: relativeToRepo(paths.candidatePath),
    sourceHash,
    outputHash,
    reasoningEffort: llmConfig.reasoningEffort,
    ...(llmConfig.temperature == null ? {} : { temperature: llmConfig.temperature }),
    maxTokens: llmConfig.maxTokens,
    timeoutMs: llmConfig.timeoutMs,
    articleSummary,
    ...(conceptSheet == null ? {} : { conceptSheet }),
    ...(conceptSheetUnusedTerms == null ? {} : { conceptSheetUnusedTerms }),
    totalInputTokens: telemetry.totalInputTokens,
    totalOutputTokens: telemetry.totalOutputTokens,
    totalCacheReadTokens: telemetry.totalCacheReadTokens,
    totalCacheWriteTokens: telemetry.totalCacheWriteTokens,
    providerCostUsd: telemetry.providerCostUsd,
    providerUpstreamCostUsd: telemetry.providerUpstreamCostUsd,
    totalDurationMs: telemetry.totalDurationMs,
    totalCostUsd: telemetry.totalCostUsd,
    pricingSource: telemetry.pricingSource,
    telemetry,
  };

  writeFileSync(paths.summaryPath, JSON.stringify(summary, null, 2), "utf8");
  writeFileSync(paths.runPath, JSON.stringify({
    runId,
    slug,
    locale,
    model: llmConfig.modelId,
    createdAt,
    sourceHash,
    outputHash,
    ...(conceptSheet == null ? {} : { conceptSheet }),
  }, null, 2), "utf8");
  appendJsonl(paths.candidatesPath, summary);

  return paths;
}

async function mapLimit<T, R>(
  items: T[],
  limit: number,
  worker: (item: T, index: number) => Promise<R>,
): Promise<R[]> {
  const results: R[] = new Array(items.length);
  let nextIndex = 0;

  async function runWorker() {
    while (nextIndex < items.length) {
      const index = nextIndex;
      nextIndex += 1;
      results[index] = await worker(items[index], index);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, () => runWorker()),
  );
  return results;
}

function normalizeCandidateForLocale(source: string, translatedBody: string): string {
  return normalizeNestedCodeFences(normalizeLocalizedCandidateBody(source, translatedBody));
}

function normalizeNestedCodeFences(source: string) {
  let lines = source.split("\n");
  let changed = true;

  while (changed) {
    changed = false;
    for (let index = 0; index < lines.length - 3; index++) {
      if (!isFenceLine(lines[index]) || !isFenceLine(lines[index + 1])) continue;

      for (let closing = index + 2; closing < lines.length - 1; closing++) {
        if (!isClosingFenceLine(lines[closing]) || !isClosingFenceLine(lines[closing + 1])) {
          continue;
        }

        lines.splice(closing, 1);
        lines.splice(index + 1, 1);
        changed = true;
        break;
      }
    }
  }

  return lines.join("\n");
}

function isFenceLine(line: string | undefined) {
  return /^\s*```[\w-]*\s*$/.test(line ?? "");
}

function isClosingFenceLine(line: string | undefined) {
  return /^\s*```\s*$/.test(line ?? "");
}

async function translateChunk(
  chunk: Chunk,
  locale: ActiveLocale,
  llmConfig: LlmConfig,
  articleSummary: string,
  previousTranslation: string | undefined,
  previousSourceContext: string | undefined,
  nextSourceContext: string | undefined,
  isQuiz: boolean,
  promptTuning?: TranslationPromptTuning,
  conceptSheet?: string,
): Promise<{
  text: string;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  providerCostUsd?: number;
  providerUpstreamCostUsd?: number;
  durationMs: number;
}> {
  const start = performance.now();

  const system = "You are a technical translator. Follow the stable translation contract in the user message. Output only the requested translated text.";
  const context = {
    chunkIndex: chunk.index,
    totalChunks: chunk.totalChunks ?? chunk.index + 1,
    previousTranslation,
    previousSourceContext,
    nextSourceContext,
    articleSummary,
    conceptSheet,
  };
  const cachedContext = buildCachedChunkContextPrompt(locale, context, isQuiz);
  const dynamicPrompt = buildDynamicChunkPrompt(chunk.text, locale, context, isQuiz);

  const model = createOpenRouterChatModel(llmConfig);
  assertNoOutOfCreditMarker();

  const result = await generateText({
    model,
    allowSystemInMessages: true,
    messages: [
      {
        role: "system",
        content: appendPromptProfile(
          system,
          promptTuning?.appendSystem,
          "TRANSLATION PROMPT PROFILE SYSTEM TUNING",
        ),
      },
      {
        role: "user",
        content: [
          cachedText(appendPromptProfile(
            cachedContext,
            promptTuning?.appendCachedContext,
            "TRANSLATION PROMPT PROFILE STABLE TUNING",
          )),
          {
            type: "text",
            text: appendPromptProfile(
              dynamicPrompt,
              promptTuning?.appendDynamic,
              "TRANSLATION PROMPT PROFILE DYNAMIC TUNING",
            ),
          },
        ],
      },
    ],
    ...(llmConfig.temperature == null ? {} : { temperature: llmConfig.temperature }),
    maxOutputTokens: llmConfig.maxTokens,
    timeout: { totalMs: llmConfig.timeoutMs },
    providerOptions: llmConfig.providerOptions,
  });

  const durationMs = Math.round(performance.now() - start);
  const usage = usageFromResult(result.usage, durationMs, result.providerMetadata);

  return {
    text: result.text,
    ...usage,
  };
}

async function generateSummary(
  title: string,
  body: string,
  llmConfig: LlmConfig,
  isQuiz: boolean,
  promptTuning: TranslationPromptTuning | undefined,
  cacheDir: string,
  refresh: boolean,
): Promise<{ text: string; usage?: TranslationTelemetry }> {
  const system = "You are a technical editor. Write concise, accurate summaries of technical articles.";
  const prompt = appendPromptProfile(
    buildSummaryPrompt(title, body, isQuiz),
    promptTuning?.appendSummary,
    "TRANSLATION PROMPT PROFILE SUMMARY TUNING",
  );
  return loadOrCreateSummary({
    cacheDir,
    refresh,
    requestKey: JSON.stringify({
      system, prompt, model: llmConfig.source, baseURL: llmConfig.providerSettings.baseURL,
      temperature: llmConfig.temperature, providerOptions: llmConfig.providerOptions,
      maxOutputTokens: 500,
    }),
    generate: async () => {
      const start = performance.now();
      assertNoOutOfCreditMarker();
      const result = await generateText({
        model: createOpenRouterChatModel(llmConfig),
        system,
        prompt,
        ...(llmConfig.temperature == null ? {} : { temperature: llmConfig.temperature }),
        maxOutputTokens: 500,
        timeout: { totalMs: llmConfig.timeoutMs },
        providerOptions: llmConfig.providerOptions,
      });
      if (result.finishReason === "length") throw new Error("Article summary hit its output limit; refusing to cache truncated context.");
      return {
        text: result.text.trim(),
        usage: usageFromResult(result.usage, Math.round(performance.now() - start), result.providerMetadata),
      };
    },
  });
}

async function translateQuiz(
  sourceBody: string,
  locale: ActiveLocale,
  llmConfig: LlmConfig,
  skipSummary: boolean,
  dryRun: boolean,
  reportOptions: QuizReportOptions,
  promptTuning?: TranslationPromptTuning,
  conceptSheet?: ConceptSheet,
  renderedPins?: string,
): Promise<{ body: string; telemetry: Telemetry; articleSummary: string }> {
  const renderedConceptSheet = joinPromptBlocks(
    conceptSheet == null ? undefined : renderConceptSheet(conceptSheet),
    renderedPins,
  );
  console.log("🧩 Parsing quiz structure...");
  const quiz = parseQuiz(sourceBody);
  console.log(`   ${quiz.challenges.length} challenges found\n`);

  const reporter = dryRun
    ? undefined
    : createQuizRunReporter(
      reportOptions.slug,
      locale,
      llmConfig,
      reportOptions.concurrency,
      reportOptions.runDir,
      reportOptions.timestamp,
      reportOptions.assertActiveRun,
    );
  reporter?.writeJson("parsed-quiz", {
    challengeCount: quiz.challenges.length,
    introLength: quiz.intro.length,
    outroLength: quiz.outro.length,
    challenges: quiz.challenges.map((challenge) => ({
      index: challenge.index,
      title: challenge.title,
      group: challenge.group,
      optionCount: challenge.options.length,
    })),
  });
  reporter?.append("quiz_parsed", { challengeCount: quiz.challenges.length });

  const telemetry = createTelemetry(llmConfig, "quiz", quiz.challenges.length);
  activeTelemetry = telemetry;
  activeRunLabel = `${reportOptions.slug} [${locale}]`;

  // Generate quiz description
  let quizDescription = "";
  if (!skipSummary && !dryRun) {
    reportOptions.assertActiveRun();
    console.log("📝 Generating quiz description...");
    const summary = await generateQuizDescription(quiz, llmConfig, promptTuning);
    reportOptions.assertActiveRun();
    quizDescription = summary.description;
    const cost = addTelemetry(telemetry, {
      index: -1,
      label: "quiz-summary",
      inputTokens: summary.telemetry.inputTokens,
      outputTokens: summary.telemetry.outputTokens,
      cacheReadTokens: summary.telemetry.cacheReadTokens,
      cacheWriteTokens: summary.telemetry.cacheWriteTokens,
      providerCostUsd: summary.telemetry.providerCostUsd,
      providerUpstreamCostUsd: summary.telemetry.providerUpstreamCostUsd,
      durationMs: summary.telemetry.durationMs,
    });
    reporter?.writeJson("quiz-summary", {
      description: quizDescription,
      rawText: summary.rawText,
      telemetry: summary.telemetry,
      cost,
    });
    reporter?.append("summary_done", {
      inputTokens: summary.telemetry.inputTokens,
      outputTokens: summary.telemetry.outputTokens,
      cacheReadTokens: summary.telemetry.cacheReadTokens,
      cacheWriteTokens: summary.telemetry.cacheWriteTokens,
      durationMs: summary.telemetry.durationMs,
      costUsd: cost.totalUsd,
    });
    console.log(`   ${quizDescription.split("\n")[0]}\n`);
  } else {
    quizDescription = "Technical quiz. Translate each challenge precisely.";
  }

  if (dryRun) {
    console.log("🧪 Dry run — printing first challenge payload:");
    console.log("---");
    const first = quiz.challenges[0];
    if (first) {
      console.log(JSON.stringify({
        title: first.title,
        group: first.group,
        options: first.options.map(o => ({ text: o.text, hint: o.hint })),
      }, null, 2));
    }
    console.log("---");
    console.log("\nExiting without translation.");
    return { body: sourceBody, telemetry: createEmptyTelemetry(llmConfig, "quiz"), articleSummary: quizDescription };
  }

  let translatedIntro = quiz.intro;
  if (quiz.intro) {
    console.log("🔄 Translating quiz intro...");
    reporter?.append("intro_started", {});
    const intro = await translateProse(quiz.intro, locale, llmConfig, quizDescription, promptTuning, renderedConceptSheet);
    reportOptions.assertActiveRun();
    translatedIntro = intro.text;
    const cost = addTelemetry(telemetry, { index: -2, label: "intro", ...intro });
    reporter?.writeJson("intro", { text: translatedIntro, telemetry: intro, cost });
    reporter?.append("intro_done", {
      inputTokens: intro.inputTokens,
      outputTokens: intro.outputTokens,
      cacheReadTokens: intro.cacheReadTokens,
      cacheWriteTokens: intro.cacheWriteTokens,
      durationMs: intro.durationMs,
      costUsd: cost.totalUsd,
    });
    console.log("   ✅ Intro done\n");
  }

  const translatedChallenges = await mapLimit(
    quiz.challenges,
    reportOptions.concurrency,
    async (challenge, i) => {
      for (let attempt = 1; attempt <= reportOptions.challengeRetries + 1; attempt++) {
        reportOptions.assertActiveRun();
        console.log(`🎯 Translating challenge ${i + 1}/${quiz.challenges.length}: "${challenge.title}" (attempt ${attempt}/${reportOptions.challengeRetries + 1})`);
        reporter?.append("challenge_started", { index: i, title: challenge.title, attempt });

        try {
          const { challenge: translatedChallenge, translation, rawText, telemetry: t } = await translateChallenge(
            challenge,
            locale,
            llmConfig,
            quizDescription,
            true,
            promptTuning,
            renderedConceptSheet,
          );
          reportOptions.assertActiveRun();

          const cost = addTelemetry(telemetry, {
            index: i,
            label: challenge.title,
            inputTokens: t.inputTokens,
            outputTokens: t.outputTokens,
            cacheReadTokens: t.cacheReadTokens,
            cacheWriteTokens: t.cacheWriteTokens,
            providerCostUsd: t.providerCostUsd,
            providerUpstreamCostUsd: t.providerUpstreamCostUsd,
            durationMs: t.durationMs,
          });

          reporter?.writeJson(`challenge-${String(i + 1).padStart(2, "0")}`, {
            index: i,
            attempt,
            originalTitle: challenge.title,
            translatedTitle: translatedChallenge.title,
            translation,
            rawText,
            telemetry: t,
            cost,
          });
          reporter?.append("challenge_done", {
            index: i,
            title: challenge.title,
            attempt,
            inputTokens: t.inputTokens,
            outputTokens: t.outputTokens,
            cacheReadTokens: t.cacheReadTokens,
            cacheWriteTokens: t.cacheWriteTokens,
            durationMs: t.durationMs,
            costUsd: cost.totalUsd,
          });

          console.log(
            `   ✅ Challenge ${i + 1} done in ${t.durationMs}ms | input: ${t.inputTokens} | output: ${t.outputTokens} | cost: $${cost.totalUsd.toFixed(6)}`,
          );
          return translatedChallenge;
        } catch (err) {
          const error = err instanceof Error ? err.message : String(err);
          reporter?.writeJson(`challenge-${String(i + 1).padStart(2, "0")}-attempt-${attempt}-error`, {
            index: i,
            attempt,
            title: challenge.title,
            error,
          });
          reporter?.append("challenge_failed", {
            index: i,
            title: challenge.title,
            attempt,
            retrying: attempt <= reportOptions.challengeRetries,
            error,
          });
          if (attempt > reportOptions.challengeRetries) {
            reporter?.writeJson(`challenge-${String(i + 1).padStart(2, "0")}-error`, {
              index: i,
              attempts: attempt,
              title: challenge.title,
              error,
            });
            throw err;
          }
        }
      }

      throw new Error(`Challenge ${i + 1} failed after ${reportOptions.challengeRetries + 1} attempts`);
    },
  );

  let translatedOutro = quiz.outro;
  if (quiz.outro) {
    console.log("\n🔄 Translating quiz outro...");
    reporter?.append("outro_started", {});
    const outro = await translateProse(quiz.outro, locale, llmConfig, quizDescription, promptTuning, renderedConceptSheet);
    reportOptions.assertActiveRun();
    translatedOutro = outro.text;
    const cost = addTelemetry(telemetry, { index: -3, label: "outro", ...outro });
    reporter?.writeJson("outro", { text: translatedOutro, telemetry: outro, cost });
    reporter?.append("outro_done", {
      inputTokens: outro.inputTokens,
      outputTokens: outro.outputTokens,
      cacheReadTokens: outro.cacheReadTokens,
      cacheWriteTokens: outro.cacheWriteTokens,
      durationMs: outro.durationMs,
      costUsd: cost.totalUsd,
    });
    console.log("   ✅ Outro done\n");
  }

  const translatedQuiz = {
    intro: translatedIntro,
    // Models translate each Challenge's group independently; pin every label
    // to the sheet so one English section name yields one translated label.
    challenges: conceptSheet == null
      ? translatedChallenges
      : applyConceptSheetChallengeGroups(conceptSheet, quiz.challenges, translatedChallenges),
    outro: translatedOutro,
  };

  const body = assembleQuiz(translatedQuiz);
  reportOptions.assertActiveRun();
  const summary = {
    slug: reportOptions.slug,
    locale,
    model: llmConfig.modelId,
    challengeCount: quiz.challenges.length,
    totalInputTokens: telemetry.totalInputTokens,
    totalOutputTokens: telemetry.totalOutputTokens,
    totalCacheReadTokens: telemetry.totalCacheReadTokens,
    totalCacheWriteTokens: telemetry.totalCacheWriteTokens,
    providerCostUsd: telemetry.providerCostUsd,
    providerUpstreamCostUsd: telemetry.providerUpstreamCostUsd,
    totalDurationMs: telemetry.totalDurationMs,
    totalCostUsd: telemetry.totalCostUsd,
    pricingSource: telemetry.pricingSource,
    progressPath: reporter ? relativeToRepo(reporter.progressPath) : undefined,
  };
  reporter?.writeJson("summary", summary);
  reporter?.append("run_done", summary);
  return { body, telemetry, articleSummary: quizDescription };
}

async function translateProse(
  text: string,
  locale: ActiveLocale,
  llmConfig: LlmConfig,
  context: string,
  promptTuning?: TranslationPromptTuning,
  conceptSheet?: string,
): Promise<{
  text: string;
  inputTokens: number;
  outputTokens: number;
  cacheReadTokens: number;
  cacheWriteTokens: number;
  providerCostUsd?: number;
  providerUpstreamCostUsd?: number;
  durationMs: number;
}> {
  const start = performance.now();
  const model = createOpenRouterChatModel(llmConfig);
  assertNoOutOfCreditMarker();

  const result = await generateText({
    model,
    allowSystemInMessages: true,
    messages: [
      {
        role: "system",
        content: appendPromptProfile(
          "You are a technical translator. Follow the stable quiz prose translation contract in the user message. Output only the requested translated text.",
          promptTuning?.appendSystem,
          "TRANSLATION PROMPT PROFILE SYSTEM TUNING",
        ),
      },
      {
        role: "user",
        content: [
          cachedText(appendPromptProfile([
            `STABLE QUIZ PROSE TRANSLATION CONTRACT (cache this across intro/outro):`,
            buildSystemPrompt(locale, true),
            ``,
            `QUIZ CONTEXT:`,
            context,
            ...(conceptSheet ? [``, conceptSheet] : []),
          ].join("\n"), promptTuning?.appendCachedContext, "TRANSLATION PROMPT PROFILE STABLE TUNING")),
          {
            type: "text",
            text: appendPromptProfile([
              `Translate the following prose into ${LOCALE_LABELS[locale]}:`,
              `---`,
              text,
              `---`,
            ].join("\n"), promptTuning?.appendQuizProse ?? promptTuning?.appendDynamic, "TRANSLATION PROMPT PROFILE QUIZ PROSE TUNING"),
          },
        ],
      },
    ],
    ...(llmConfig.temperature == null ? {} : { temperature: llmConfig.temperature }),
    maxOutputTokens: llmConfig.maxTokens,
    timeout: { totalMs: llmConfig.timeoutMs },
    providerOptions: llmConfig.providerOptions,
  });
  const durationMs = Math.round(performance.now() - start);
  const usage = usageFromResult(result.usage, durationMs, result.providerMetadata);

  return {
    text: result.text.trim(),
    ...usage,
  };
}

function createEmptyTelemetry(llmConfig: LlmConfig, chunkSize: string): Telemetry {
  return {
    model: llmConfig.modelId,
    chunkSize,
    totalChunks: 0,
    totalInputTokens: 0,
    totalOutputTokens: 0,
    totalCacheReadTokens: 0,
    totalCacheWriteTokens: 0,
    providerCostUsd: undefined,
    providerUpstreamCostUsd: undefined,
    totalDurationMs: 0,
    totalCostUsd: 0,
    pricingSource: estimateTokenCost(llmConfig.modelId, 0, 0).pricingSource,
    chunks: [],
  };
}

function parseQuizConcurrency(value: string | boolean | undefined) {
  if (value === undefined || value === true) return DEFAULT_PARALLEL_CHALLENGE_CALLS;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 1) {
    throw new Error(`--quiz-concurrency must be a positive integer. Received "${value}".`);
  }
  return Math.min(parsed, MAX_PARALLEL_CHALLENGE_CALLS);
}

function parseChallengeRetries(value: string | boolean | undefined) {
  if (value === undefined || value === true) return DEFAULT_CHALLENGE_RETRIES;
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed < 0) {
    throw new Error(`--challenge-retries must be a non-negative integer. Received "${value}".`);
  }
  return Math.min(parsed, MAX_CHALLENGE_RETRIES);
}

async function main() {
  const options = parseArgs();
  const slug = requireString(options, "slug");
  const locale = requireActiveLocale(options);
  const modelId = requireString(options, "model");
  const chunkSizeInput = typeof options["chunk"] === "string" ? options["chunk"] : DEFAULT_CHUNK_SIZE;
  const skipSummary = options["skip-summary"] === true;
  const dryRun = options["dry-run"] === true;
  const shouldPublish = options["no-publish"] !== true;
  const shouldOnlyModified = options["only-modified"] === true;
  const quizConcurrency = parseQuizConcurrency(options["quiz-concurrency"]);
  const challengeRetries = parseChallengeRetries(options["challenge-retries"]);
  const promptProfileId = optionalString(options, "prompt-profile-id") ?? optionalString(options, "translation-prompt-profile-id");
  const usePromptProfile = options["no-prompt-profile"] !== true;
  const useConceptSheet = options["no-concept-sheet"] !== true && options["no-style-sheet"] !== true;
  const refreshConceptSheet = options["refresh-concept-sheet"] === true || options["refresh-style-sheet"] === true;
  const conceptSheetModelInput = optionalString(options, "concept-sheet-model") ?? optionalString(options, "style-sheet-model");
  const runLockPath = typeof options["run-lock-path"] === "string" ? options["run-lock-path"] : undefined;
  const expectedRunId = typeof options["run-id"] === "string" ? options["run-id"] : undefined;
  const assertActiveRun = () => assertRunLock(runLockPath, expectedRunId);
  assertActiveRun();
  assertNoOutOfCreditMarker();

  const llmConfig = resolveLlmConfig(modelId);
  const paths = getPostPaths(slug, locale);
  const { sourcePath, targetPath } = paths;
  const runTimestamp = createRunTimestamp();
  const runPaths = getCandidateRunPaths(slug, locale, llmConfig.modelId, runTimestamp);

  if (!existsSync(sourcePath)) {
    throw new Error(`Source file not found: ${sourcePath}`);
  }

  if (shouldOnlyModified && !isTranslationOlderThanSource(paths)) {
    console.log(`Skipping ${slug} [${locale}]; English modified is not newer than the translation modified date.`);
    return;
  }

  const sourceRaw = readFileSync(sourcePath, "utf8");
  const parsed = matter(sourceRaw);
  const sourceBody = parsed.content;
  const isQuiz = parsed.data.category === "Quiz";
  const promptTuning = resolveTranslationPromptTuning(
    locale,
    llmConfig.modelId,
    isQuiz,
    promptProfileId,
    usePromptProfile,
  );

  console.log(`\n📄 Source: ${relativeToRepo(sourcePath)}`);
  console.log(`🎯 Target: ${relativeToRepo(targetPath)}`);
  console.log(`🌐 Locale: ${locale}`);
  console.log(`🗂️  Candidate run: ${safeModelPathName(llmConfig.modelId)}@${runTimestamp}`);
  if (isQuiz) {
    console.log(`✂️  Strategy: 1 question per API call, ${quizConcurrency} parallel challenge calls, ${challengeRetries} retries`);
  } else {
    console.log(`✂️  Chunk strategy: ${chunkSizeInput}`);
  }
  console.log(`🤖 Model: ${llmConfig.modelId} (temp=${llmConfig.temperature}, maxTokens=${llmConfig.maxTokens}, effort=${llmConfig.reasoningEffort}, timeout=${llmConfig.timeoutMs}ms)\n`);
  if (promptTuning != null) {
    console.log(`🧪 Prompt profile: ${promptTuning.profileId} v${promptTuning.version}\n`);
  }

  // One glossary + register decision per source+locale, reused by every
  // chunk, frontmatter field, Challenge, and candidate model.
  let conceptSheet: Awaited<ReturnType<typeof loadOrCreateConceptSheet>> | undefined;
  if (useConceptSheet && !dryRun) {
    assertActiveRun();
    conceptSheet = await loadOrCreateConceptSheet({
      sourceRaw,
      locale,
      cacheDir: runPaths.localeReportDir,
      refresh: refreshConceptSheet,
      call: () => {
        const sheetConfig = resolveLlmConfig(conceptSheetModelInput ?? modelId);
        assertNoOutOfCreditMarker();
        console.log(`📘 Generating concept sheet with ${sheetConfig.modelId}...`);
        return {
          model: createOpenRouterChatModel(sheetConfig),
          modelId: sheetConfig.modelId,
          temperature: sheetConfig.temperature,
          maxOutputTokens: sheetConfig.maxTokens,
          timeoutMs: sheetConfig.timeoutMs,
          providerOptions: sheetConfig.providerOptions,
        };
      },
    });
    assertActiveRun();
    console.log(
      `📘 Concept sheet ${conceptSheet.generated ? "written" : "reused"}: ${relativeToRepo(conceptSheet.path)} `
      + `(${conceptSheet.sheet.terms.length} terms, ${conceptSheet.sheet.challengeGroups.length} groups, address: ${conceptSheet.sheet.register.addressForm})\n`,
    );
  }
  // Author-approved adaptations for cultural references; see pins.ts.
  const pins = loadPins(sourcePath);
  for (const orphan of findOrphanedPins(pins, sourceRaw)) {
    console.warn(`⚠️  Pinned adaptation no longer matches the source: ${JSON.stringify(orphan.source)}`);
  }
  const renderedPins = renderPins(pins, locale);
  if (renderedPins != null) {
    console.log(`📌 Pinned adaptations: ${pins.length}\n`);
  }
  const renderedConceptSheet = joinPromptBlocks(
    conceptSheet == null ? undefined : renderConceptSheet(conceptSheet.sheet),
    renderedPins,
  );

  let translatedBody: string;
  let telemetry: Telemetry;
  let articleSummary: string;
  const pendingUsage: Array<{ index: number; label: string } & TranslationTelemetry> = [];

  if (isQuiz) {
    console.log(`🎯 Quiz detected: ${slug}\n`);
    activeRunLabel = `${slug} [${locale}]`;
    assertActiveRun();
    const result = await translateQuiz(sourceBody, locale, llmConfig, skipSummary, dryRun, {
      slug,
      locale,
      concurrency: quizConcurrency,
      challengeRetries,
      runDir: runPaths.runDir,
      timestamp: runTimestamp,
      assertActiveRun,
    }, promptTuning, conceptSheet?.sheet, renderedPins);
    if (dryRun) return;
    translatedBody = result.body;
    telemetry = result.telemetry;
    articleSummary = result.articleSummary;
  } else {
    activeRunLabel = `${slug} [${locale}]`;
    // Regular article translation
    const strategy = parseChunkSize(chunkSizeInput);

    if (!skipSummary && !dryRun) {
      assertActiveRun();
      console.log("📝 Generating article summary...");
      const summary = await generateSummary(parsed.data.title ?? slug, sourceBody, llmConfig, false, promptTuning, runPaths.articleReportDir, options["refresh-summary"] === true);
      articleSummary = summary.text;
      if (summary.usage) pendingUsage.push({ index: -5, label: "article-summary", ...summary.usage });
      else console.log("   Reused cached English summary (no model call).");
      assertActiveRun();
      console.log(`   Summary: ${articleSummary.slice(0, 120)}...\n`);
    } else {
      articleSummary = "No summary provided. Translate each chunk independently.";
    }

    console.log("✂️  Chunking article...");
    const segments = extractSegments(sourceBody);
    const chunks = chunkSegments(segments, strategy);
    console.log(`   ${chunks.length} chunks created\n`);

    if (dryRun) {
      console.log("🧪 Dry run — printing first chunk:");
      console.log("---");
      console.log(chunks[0]?.text ?? "(no chunks)");
      console.log("---");
      console.log("\nExiting without translation.");
      return;
    }

    assertActiveRun();
    const result = await translateArticleChunks(chunks, locale, llmConfig, articleSummary, chunkSizeInput, assertActiveRun, promptTuning, renderedConceptSheet);
    assertActiveRun();
    translatedBody = reassembleChunks(result.translatedChunks);
    telemetry = result.telemetry;
  }

  for (const entry of pendingUsage) addTelemetry(telemetry, entry);

  if (conceptSheet?.telemetry != null) {
    // The run that wrote the sheet pays for it; runs reusing it add nothing.
    const t = conceptSheet.telemetry;
    addTelemetry(telemetry, {
      index: -4,
      label: "concept-sheet",
      inputTokens: t.inputTokens,
      outputTokens: t.outputTokens,
      cacheReadTokens: t.cacheReadTokens,
      cacheWriteTokens: t.cacheWriteTokens,
      providerCostUsd: t.providerCostUsd,
      providerUpstreamCostUsd: t.providerUpstreamCostUsd,
      durationMs: t.durationMs,
    });
  }

  assertActiveRun();
  const normalizedBody = normalizeCandidateForLocale(sourceRaw, translatedBody);

  // Build frontmatter
  const frontmatter: Record<string, unknown> = { ...parsed.data };
  const frontmatterUsage: TranslationTelemetry[] = [];
  const translatedFrontmatter = await translateFrontmatter(frontmatter, locale, llmConfig, isQuiz, promptTuning, renderedConceptSheet, frontmatterUsage);
  frontmatterUsage.forEach((usage, i) => addTelemetry(telemetry, { index: -6 - i, label: "frontmatter", ...usage }));
  // Record which English source this was translated from, so a later source
  // edit makes the translation detectably stale.
  translatedFrontmatter[SOURCE_HASH_KEY] = hashPostSource(sourceRaw);
  assertActiveRun();
  const frontmatterYaml = matter.stringify("", translatedFrontmatter).trim();

  const finalOutput = frontmatterYaml + "\n" + normalizedBody;

  const reportName = isQuiz ? "quiz" : chunkSizeInput;
  const chunkReportName = `chunked-${reportName.replace(/[^a-z0-9]/gi, "")}.md`;
  const chunkReport = formatTelemetryReport(telemetry, articleSummary);

  // Warn-only: inflection can hide a correctly used term, so never fail here.
  // Warn-only: the judge sees the same check and turns each miss into a fix.
  const pinViolations = findPinViolations(pins, locale, sourceRaw, finalOutput);
  if (pinViolations.length > 0) {
    console.warn(`⚠️  ${pinViolations.length} exact pinned rendering(s) are missing from the output:`);
    for (const violation of pinViolations) {
      console.warn(`   ${JSON.stringify(violation.source)} → ${JSON.stringify(violation.expected)}`);
    }
  }
  const conceptSheetUnusedTerms = conceptSheet == null
    ? undefined
    : findUnusedConceptSheetTerms(conceptSheet.sheet, sourceRaw, finalOutput);
  if (conceptSheetUnusedTerms != null && conceptSheetUnusedTerms.length > 0) {
    console.warn(`⚠️  ${conceptSheetUnusedTerms.length} concept sheet term(s) appear in the source but their target never appears in the output:`);
    for (const term of conceptSheetUnusedTerms) {
      console.warn(`   - "${term.source}" → "${term.target}"`);
    }
  }

  assertActiveRun();
  const candidatePaths = writeCandidateRun({
    slug,
    locale,
    sourcePath,
    targetPath,
    sourceRaw,
    finalOutput,
    telemetry,
    articleSummary,
    llmConfig,
    timestamp: runTimestamp,
    chunkReportName,
    chunkReport,
    conceptSheet: conceptSheet == null ? undefined : toConceptSheetRef(conceptSheet, relativeToRepo),
    conceptSheetUnusedTerms,
  });

  if (shouldPublish) {
    assertActiveRun();
    assertTranslationLength({
      sourceContents: sourceRaw,
      targetContents: finalOutput,
      targetPath,
    });
    assertActiveRun();
    mkdirSync(dirname(targetPath), { recursive: true });
    writeFileSync(targetPath, finalOutput, "utf8");
  }

  console.log(`\n✅ Candidate written to ${relativeToRepo(candidatePaths.candidatePath)}`);
  if (shouldPublish) {
    console.log(`✅ Translation written to ${relativeToRepo(targetPath)}`);
  } else {
    console.log(`⏭️  Skipped publishing to ${relativeToRepo(targetPath)} (--no-publish)`);
  }
  console.log(`📊 Report written to ${relativeToRepo(join(candidatePaths.runDir, chunkReportName))}`);
  console.log(
    `   Total: ${telemetry.totalInputTokens} input tokens, ${telemetry.totalOutputTokens} output tokens, ${telemetry.totalDurationMs}ms, $${telemetry.totalCostUsd.toFixed(6)} estimated`,
  );
  printTelemetryTotals(`Article totals for ${slug} [${locale}]`, telemetry);
}

async function translateArticleChunks(
  chunks: Chunk[],
  locale: ActiveLocale,
  llmConfig: LlmConfig,
  articleSummary: string,
  chunkSize: string,
  assertActiveRun: () => void,
  promptTuning?: TranslationPromptTuning,
  conceptSheet?: string,
): Promise<{ translatedChunks: Chunk[]; telemetry: Telemetry }> {
  const translatedChunks: Chunk[] = [];
  const telemetry = createTelemetry(llmConfig, chunkSize, chunks.length);
  activeTelemetry = telemetry;

  let previousTranslation: string | undefined;

  for (let i = 0; i < chunks.length; i++) {
    assertActiveRun();
    const chunk = chunks[i];
    chunk.totalChunks = chunks.length;

    console.log(`🔄 Translating chunk ${i + 1}/${chunks.length}...`);

    const { text, inputTokens, outputTokens, cacheReadTokens, cacheWriteTokens, providerCostUsd, providerUpstreamCostUsd, durationMs } = await translateChunk(
      chunk,
      locale,
      llmConfig,
      articleSummary,
      previousTranslation,
      previousParagraphContext(chunks, i),
      nextParagraphContext(chunks, i),
      false,
      promptTuning,
      conceptSheet,
    );
    assertActiveRun();

    const cost = addTelemetry(telemetry, {
      index: i,
      inputTokens,
      outputTokens,
      cacheReadTokens,
      cacheWriteTokens,
      providerCostUsd,
      providerUpstreamCostUsd,
      durationMs,
    });

    translatedChunks.push({
      index: i,
      segments: [{ type: "text", content: text }],
      text,
    });

    previousTranslation = text;

    console.log(
      `   ✅ Done in ${durationMs}ms | input: ${inputTokens} (${cacheReadTokens} cached read, ${cacheWriteTokens} cached write) | output: ${outputTokens} | cost: $${cost.totalUsd.toFixed(6)}`,
    );
  }

  return { translatedChunks, telemetry };
}

function previousParagraphContext(chunks: Chunk[], index: number) {
  return edgeParagraphContext(chunks[index - 1], "last");
}

function nextParagraphContext(chunks: Chunk[], index: number) {
  return edgeParagraphContext(chunks[index + 1], "first");
}

function edgeParagraphContext(chunk: Chunk | undefined, edge: "first" | "last") {
  if (chunk == null) return undefined;
  const textSegments = chunk.segments
    .filter((segment) => segment.type === "text")
    .map((segment) => segment.content.trim())
    .filter(Boolean);
  const paragraph = edge === "first" ? textSegments[0] : textSegments.at(-1);
  if (paragraph == null) return undefined;
  return paragraph.length > 700 ? `${paragraph.slice(0, 700)}...` : paragraph;
}

async function translateFrontmatter(
  frontmatter: Record<string, unknown>,
  locale: ActiveLocale,
  llmConfig: LlmConfig,
  isQuiz: boolean,
  promptTuning?: TranslationPromptTuning,
  conceptSheet?: string,
  usageSink?: TranslationTelemetry[],
): Promise<Record<string, unknown>> {
  const result = omitInheritedTranslatedFrontmatter(normalizeFrontmatterAssetPaths(frontmatter));

  for (const key of ["date", "modified", "minReleaseDate"]) {
    const value = result[key];
    if (value instanceof Date) {
      result[key] = value.toISOString().slice(0, 10);
    }
  }

  // Only translate reader-facing strings
  const keysToTranslate = ["title", "subTitle", "cover_alt"];

  for (const key of keysToTranslate) {
    const value = result[key];
    if (typeof value !== "string" || !value.trim()) continue;

    const model = createOpenRouterChatModel(llmConfig);
    assertNoOutOfCreditMarker();
    const callStart = performance.now();
    const translation = await generateText({
      model,
      allowSystemInMessages: true,
      messages: [
        {
          role: "system",
          content: appendPromptProfile(
            "You are a technical translator. Follow the stable frontmatter translation contract in the user message. Output only the requested translated text.",
            promptTuning?.appendSystem,
            "TRANSLATION PROMPT PROFILE SYSTEM TUNING",
          ),
        },
        {
          role: "user",
          content: [
            cachedText(appendPromptProfile([
              `STABLE FRONTMATTER TRANSLATION CONTRACT (cache this across frontmatter fields):`,
              buildSystemPrompt(locale, isQuiz),
              ...(conceptSheet ? [``, conceptSheet] : []),
            ].join("\n"), promptTuning?.appendFrontmatter ?? promptTuning?.appendCachedContext, "TRANSLATION PROMPT PROFILE FRONTMATTER TUNING")),
            {
              type: "text",
              text: `Translate the following ${key} into ${LOCALE_LABELS[locale]}. Keep it concise and natural. Use normal word spacing; do not concatenate adjacent words.\n\n${value}`,
            },
          ],
        },
      ],
      ...(llmConfig.temperature == null ? {} : { temperature: llmConfig.temperature }),
      maxOutputTokens: 500,
      timeout: { totalMs: llmConfig.timeoutMs },
      providerOptions: llmConfig.providerOptions,
    });

    usageSink?.push(usageFromResult(translation.usage, Math.round(performance.now() - callStart), translation.providerMetadata));
    result[key] = translation.text.trim();
  }

  return result;
}

function formatTelemetryReport(telemetry: Telemetry, summary: string): string {
  const lines: string[] = [];
  lines.push(`# Chunked Translation Report`);
  lines.push("");
  lines.push(`- **Model**: ${telemetry.model}`);
  lines.push(`- **Chunk size**: ${telemetry.chunkSize}`);
  lines.push(`- **Total chunks**: ${telemetry.totalChunks}`);
  lines.push(`- **Total input tokens**: ${telemetry.totalInputTokens}`);
  lines.push(`- **Total output tokens**: ${telemetry.totalOutputTokens}`);
  lines.push(`- **Cache read tokens**: ${telemetry.totalCacheReadTokens}`);
  lines.push(`- **Cache write tokens**: ${telemetry.totalCacheWriteTokens}`);
  lines.push(`- **Total duration**: ${telemetry.totalDurationMs}ms`);
  lines.push(`- **Estimated cost**: $${telemetry.totalCostUsd.toFixed(6)} (${telemetry.pricingSource})`);
  lines.push("");
  lines.push(`## Article Summary`);
  lines.push(summary);
  lines.push("");
  lines.push(`## Per-Chunk Telemetry`);
  lines.push("");
  lines.push("| Chunk | Input Tokens | Cache Read | Cache Write | Output Tokens | Duration (ms) | Est. Cost |");
  lines.push("|-------|-------------:|-----------:|------------:|--------------:|--------------:|----------:|");
  for (const c of telemetry.chunks) {
    const label = c.label ?? (c.index >= 0 ? String(c.index + 1) : String(c.index));
    lines.push(`| ${label} | ${c.inputTokens} | ${c.cacheReadTokens} | ${c.cacheWriteTokens} | ${c.outputTokens} | ${c.durationMs} | $${c.costUsd.toFixed(6)} |`);
  }
  lines.push("");
  return lines.join("\n");
}

if (import.meta.main) {
  main().catch((err) => {
    if (isOutOfCreditError(err)) {
      const options = parseArgs();
      recordOutOfCreditIssue(err, {
        script: "translate-chunked",
        slug: typeof options.slug === "string" ? options.slug : undefined,
        locale: typeof options.locale === "string" ? options.locale : undefined,
        model: typeof options.model === "string" ? options.model : undefined,
      });
    }
    console.error("\n❌ Translation failed:", err.message);
    process.exit(1);
  });
}
