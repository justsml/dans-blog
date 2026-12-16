/**
 * Frontier-model extraction of pinned adaptations.
 *
 * Cheap candidate models translate chunk by chunk and flatten anything that
 * depends on English: puns, idioms, film quotes, hijacked titles. So before
 * candidates run, one strong model reads the whole post once and proposes a
 * pin for each such expression, with a treatment for every active locale. An
 * optional second model from another lab reviews the draft. The result is
 * merged into `i18n-pins.json` (see pins.ts), which every candidate, the
 * judge, and the scorers then treat as binding.
 *
 * One call covers all locales, so the cost is per post, not per translation.
 */

import { existsSync, mkdirSync, readFileSync, rmSync, statSync } from "node:fs";
import { join } from "node:path";
import type { LanguageModel } from "ai";
import { jsonrepair } from "jsonrepair";
import { z } from "zod";
import { generateText } from "./ai-sdk.ts";
import { extractJsonObject } from "./judge-utils.ts";
import {
  assertGenerationNotTokenLimited,
  cachedUserMessage,
  diagnosticsFromResult,
  plainUserMessage,
  usageFromResult,
  type TranslationTelemetry,
} from "./llm-telemetry.ts";
import {
  hashPinsSource,
  loadPinsFile,
  mergePins,
  pinsNeedExtraction,
  writePinsFile,
  type Pin,
} from "./pins.ts";
import { createOpenRouterChatModel, resolveLlmConfig } from "./core/model-config.ts";
import { ACTIVE_LOCALES, LOCALE_LABELS } from "../../shared/i18n.ts";

/** Extractor first, reviewer second. Different labs on purpose. */
export const DEFAULT_PIN_MODELS = [
  "openrouter/anthropic/claude-opus-5.5",
  "openrouter/openai/gpt-6.1-sol",
] as const;

export const MAX_PIN_MODELS = 2;
export const MAX_PROPOSED_PINS = 24;
const LOCK_STALE_MS = 15 * 60 * 1000;
const LOCK_POLL_MS = 2000;

// Lenient shape for what a model returns; normalizePinProposals() tightens it.
const ProposalSchema = z.object({
  pins: z.array(z.object({
    source: z.string(),
    reference: z.string().nullish(),
    intent: z.string().nullish(),
    fallback: z.string().nullish(),
    locales: z.record(z.string(), z.object({
      text: z.string().nullish(),
      note: z.string().nullish(),
    }).nullish()).nullish(),
  })).default([]),
});

export interface PinModelCall {
  model: LanguageModel;
  modelId: string;
  temperature?: number;
  maxOutputTokens: number;
  timeoutMs: number;
  providerOptions?: Parameters<typeof generateText>[0]["providerOptions"];
}

function localeList() {
  return ACTIVE_LOCALES.map((locale) => `${locale} (${LOCALE_LABELS[locale]})`).join(", ");
}

const OUTPUT_CONTRACT = [
  `Return one JSON object: {"pins": [{"source", "reference", "intent", "fallback", "locales"}]}.`,
  `- source: the expression copied VERBATIM from the article, as one contiguous run of text on a single line. Keep it as short as it can be while still unambiguous. No Markdown markers, no ellipsis, no paraphrase. A pin whose source is not found in the article is discarded.`,
  `- reference: one sentence on what is being referenced or how the wordplay works, written for a translator who has never met it. Omit for a plain idiom.`,
  `- intent: the job the line does for the reader (the effect to preserve), in one sentence.`,
  `- fallback: what a translator should do in a locale that has no entry of its own.`,
  `- locales: an object keyed by locale code. Give an entry for every locale where the right move differs from the fallback; skip a locale only when the fallback is truly all there is to say. Each entry is {"note"} and/or {"text"}:`,
  `  - note: what a native writer should do there: the equivalent idiom, whether the reference travels, the title the work is known by in that market, what to avoid.`,
  `  - text: an exact rendering every translator must use verbatim. Only for a self-contained phrase that will not need inflecting to fit a sentence (a title, a heading, a fixed idiom, a standalone punchline), and only when you would stake your name on it as native, idiomatic writing.`,
  `Output raw JSON only. No Markdown fences, no commentary.`,
].join("\n");

const SELECTION_RULES = [
  `Pin an expression when a literal translation would lose the joke, the reference, or the meaning:`,
  `- puns and wordplay, including titles and headings that hijack a known phrase;`,
  `- idioms and figures of speech;`,
  `- references to films, songs, TV, books, history, politics, sports, or internet culture;`,
  `- metaphors that lean on one culture's money, measurements, schooling, food, or workplace habits;`,
  `- running jokes and callbacks, where each locale needs one consistent treatment.`,
  `Do not pin technical terms, product names, metric names, code, or plain sentences: a separate glossary handles terminology.`,
  `Pin at most ${MAX_PROPOSED_PINS} expressions. If there are more, keep the ones a literal translation would damage most.`,
  ``,
  `Rules for the locale treatments:`,
  `- Preserve the effect, not the words. Prefer the idiom a native engineer would actually write over a calque of the English one.`,
  `- Never invent a quotation. Give the wording of an official dub, subtitle, or published translation only when you are certain of it; otherwise say to keep the reference by name and translate the line plainly.`,
  `- Say so when a reference does not travel to a market, and name the nearest thing that does or say to drop to plain meaning. Do not swap in a local reference that changes what the author claims.`,
  `- Say when something must stay in English (a product name inside the pun, a quoted lyric).`,
  `- Never tell the translator to explain the joke in the prose.`,
].join("\n");

function renderExistingPins(existing: Pin[]) {
  if (existing.length === 0) return `(none)`;
  return existing.map((pin) => {
    const covered = Object.keys(pin.locales);
    return `- ${JSON.stringify(pin.source)} (locales already decided: ${covered.length === 0 ? "none" : covered.join(", ")})`;
  }).join("\n");
}

function renderSourceBlock(sourceRaw: string, existing: Pin[]) {
  return [
    `PINS ALREADY ON FILE (decided; do not contradict them). You may return an entry with the same source to add locales that pin does not cover yet; anything else you say about it is ignored:`,
    renderExistingPins(existing),
    ``,
    `FULL ENGLISH SOURCE (frontmatter + body):`,
    `--- SOURCE START ---`,
    sourceRaw,
    `--- SOURCE END ---`,
  ].join("\n");
}

export function buildPinExtractionPrompt(sourceRaw: string, existing: Pin[]) {
  const stable = [
    `You are the localization lead for a technical blog with a dry, cheeky voice. One English article is about to be translated into these locales by cheaper models working chunk by chunk: ${localeList()}.`,
    `Those translators handle plain prose well and flatten everything that depends on English. Your job is to read the whole article once and decide, for each such expression, how it should land in every locale. Your decisions are binding on every translator and on the judge.`,
    ``,
    SELECTION_RULES,
    ``,
    OUTPUT_CONTRACT,
  ].join("\n");
  return { stable, dynamic: renderSourceBlock(sourceRaw, existing) };
}

export function buildPinReviewPrompt(sourceRaw: string, existing: Pin[], draft: Pin[]) {
  const stable = [
    `You are the second localization lead reviewing a colleague's pinned adaptations for one English article that will be translated into: ${localeList()}.`,
    `Cheaper models will follow the final list to the letter, so a wrong or stilted rendering here is copied into every translation. Review it as a native-level writer in each locale.`,
    ``,
    `Do all of the following, then return the COMPLETE revised list (not a diff):`,
    `- Fix any rendering or note that is unidiomatic, mistranslated, culturally off, or that invents a quotation.`,
    `- Downgrade an exact "text" to a "note" when the phrase would need inflecting to fit a sentence, or when you are not certain of it.`,
    `- Remove draft pins that a competent literal translation would handle fine.`,
    `- Add expressions the draft missed.`,
    `- Fill in locales the draft skipped where the fallback is not enough.`,
    ``,
    SELECTION_RULES,
    ``,
    OUTPUT_CONTRACT,
  ].join("\n");
  const dynamic = [
    `DRAFT PINS TO REVIEW:`,
    JSON.stringify({ pins: draft.map(({ origin: _origin, ...pin }) => pin) }, null, 2),
    ``,
    renderSourceBlock(sourceRaw, existing),
  ].join("\n");
  return { stable, dynamic };
}

function clean(value: string | null | undefined) {
  const trimmed = (value ?? "").trim();
  return trimmed === "" ? undefined : trimmed;
}

/**
 * Parse a model reply into valid pins. Entries that cannot be used (source
 * not in the article, no intent, duplicate) are dropped rather than failing
 * the run; an unparseable reply throws.
 */
export function parsePinProposals(text: string, sourceRaw: string): Pin[] {
  const jsonText = extractJsonObject(text);
  if (jsonText == null) {
    throw new Error("Pin extraction response did not contain a JSON object.");
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    parsed = JSON.parse(jsonrepair(jsonText));
  }

  const validated = ProposalSchema.safeParse(parsed);
  if (!validated.success) {
    throw new Error(`Pin extraction JSON validation failed: ${validated.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")}`);
  }

  const seen = new Set<string>();
  const pins: Pin[] = [];
  for (const proposal of validated.data.pins) {
    const source = proposal.source.trim();
    const intent = clean(proposal.intent);
    if (source === "" || intent == null || seen.has(source) || !sourceRaw.includes(source)) continue;
    seen.add(source);

    const locales: Pin["locales"] = {};
    for (const locale of ACTIVE_LOCALES) {
      const local = proposal.locales?.[locale];
      const textValue = clean(local?.text);
      const note = clean(local?.note);
      if (textValue == null && note == null) continue;
      locales[locale] = { ...(textValue ? { text: textValue } : {}), ...(note ? { note } : {}) };
    }

    const reference = clean(proposal.reference);
    pins.push({
      source,
      ...(reference ? { reference } : {}),
      intent,
      fallback: clean(proposal.fallback) ?? "Keep the intent; use the natural local expression rather than a literal translation.",
      locales,
    });
    if (pins.length >= MAX_PROPOSED_PINS) break;
  }
  return pins;
}

async function callPinModel(call: PinModelCall, prompt: { stable: string; dynamic: string }, label: string) {
  const start = performance.now();
  const result = await generateText({
    model: call.model,
    allowSystemInMessages: true,
    messages: [
      {
        role: "system",
        content: "You are a senior localization lead for technical writing. Respond with valid JSON only.",
      },
      cachedUserMessage(prompt.stable),
      plainUserMessage(prompt.dynamic),
    ],
    ...(call.temperature == null ? {} : { temperature: call.temperature }),
    maxOutputTokens: call.maxOutputTokens,
    timeout: { totalMs: call.timeoutMs },
    ...(call.providerOptions == null ? {} : { providerOptions: call.providerOptions }),
  });
  const durationMs = Math.round(performance.now() - start);
  assertGenerationNotTokenLimited(label, result, call.maxOutputTokens);
  return {
    text: result.text,
    telemetry: usageFromResult(result.usage, durationMs, result.providerMetadata, diagnosticsFromResult(result)),
  };
}

export interface PinExtractionStep {
  role: "extract" | "review";
  model: string;
  proposed: number;
  telemetry?: TranslationTelemetry;
  error?: string;
}

/**
 * Run the extractor, then each reviewer in turn. A reviewer that fails or
 * returns nothing usable leaves the previous list standing.
 */
export async function extractPinProposals(options: {
  sourceRaw: string;
  existing: Pin[];
  calls: PinModelCall[];
}): Promise<{ proposals: Pin[]; steps: PinExtractionStep[] }> {
  const [extractor, ...reviewers] = options.calls;
  if (extractor == null) throw new Error("Pin extraction needs at least one model.");

  const steps: PinExtractionStep[] = [];
  const first = await callPinModel(
    extractor,
    buildPinExtractionPrompt(options.sourceRaw, options.existing),
    `Pin extraction ${extractor.modelId}`,
  );
  let proposals = parsePinProposals(first.text, options.sourceRaw);
  steps.push({ role: "extract", model: extractor.modelId, proposed: proposals.length, telemetry: first.telemetry });

  for (const reviewer of reviewers) {
    try {
      const reply = await callPinModel(
        reviewer,
        buildPinReviewPrompt(options.sourceRaw, options.existing, proposals),
        `Pin review ${reviewer.modelId}`,
      );
      const reviewed = parsePinProposals(reply.text, options.sourceRaw);
      if (reviewed.length === 0 && proposals.length > 0) {
        steps.push({ role: "review", model: reviewer.modelId, proposed: 0, telemetry: reply.telemetry, error: "Reviewer returned no usable pins; kept the draft." });
        continue;
      }
      proposals = reviewed;
      steps.push({ role: "review", model: reviewer.modelId, proposed: reviewed.length, telemetry: reply.telemetry });
    } catch (error) {
      steps.push({ role: "review", model: reviewer.modelId, proposed: 0, error: error instanceof Error ? error.message : String(error) });
    }
  }

  return { proposals, steps };
}

function sleep(milliseconds: number) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

/**
 * Several candidate runs for the same post (one per locale) start at once.
 * `mkdir` is atomic, so only one of them pays for the extraction; the rest
 * wait and then find the file fresh.
 */
async function withPinsLock<T>(lockDir: string, work: () => Promise<T>): Promise<T> {
  for (;;) {
    try {
      mkdirSync(lockDir);
      break;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      const ageMs = Date.now() - (existsSync(lockDir) ? statSync(lockDir).mtimeMs : Date.now());
      if (ageMs > LOCK_STALE_MS) {
        rmSync(lockDir, { recursive: true, force: true });
        continue;
      }
      await sleep(LOCK_POLL_MS);
    }
  }
  try {
    return await work();
  } finally {
    rmSync(lockDir, { recursive: true, force: true });
  }
}

export interface EnsurePinsResult {
  status: "fresh" | "extracted";
  path?: string;
  total: number;
  added: number;
  filled: number;
  dropped: number;
  steps: PinExtractionStep[];
}

/**
 * Make sure the models have read the current version of the post. Returns
 * at once when `i18n-pins.json` already records this source hash; otherwise
 * runs the extraction, merges it into the file, and stamps the hash.
 */
export async function ensurePins(options: {
  sourcePath: string;
  refresh?: boolean;
  dryRun?: boolean;
  lockDir: string;
  calls: () => PinModelCall[];
}): Promise<EnsurePinsResult> {
  const isFresh = () => {
    const file = loadPinsFile(options.sourcePath);
    return { file, fresh: !pinsNeedExtraction(file, readFileSync(options.sourcePath, "utf8")) };
  };
  const fresh = (file: ReturnType<typeof loadPinsFile>): EnsurePinsResult => ({
    status: "fresh", total: file?.pins.length ?? 0, added: 0, filled: 0, dropped: 0, steps: [],
  });

  const before = isFresh();
  if (before.fresh && options.refresh !== true) return fresh(before.file);

  return withPinsLock(options.lockDir, async () => {
    // Another run may have finished the same extraction while this one waited.
    const current = isFresh();
    if (current.fresh && options.refresh !== true) return fresh(current.file);

    const sourceRaw = readFileSync(options.sourcePath, "utf8");
    const existing = current.file?.pins ?? [];
    const calls = options.calls();
    const { proposals, steps } = await extractPinProposals({ sourceRaw, existing, calls });
    const merged = mergePins(existing, proposals, sourceRaw);
    const path = options.dryRun === true ? undefined : writePinsFile(options.sourcePath, {
      extraction: {
        sourceHash: hashPinsSource(sourceRaw),
        models: calls.map((call) => call.modelId),
        extractedAt: new Date().toISOString(),
      },
      pins: merged.pins,
    });

    return { status: "extracted", path, total: merged.pins.length, added: merged.added, filled: merged.filled, dropped: merged.dropped, steps };
  });
}

export function pinsLockDir(repoRoot: string, slug: string) {
  return join(repoRoot, ".git", `i18n-pins-${slug.replace(/[^a-zA-Z0-9_-]/g, "_")}.lock`);
}

export function describePinExtraction(result: EnsurePinsResult): string[] {
  if (result.status === "fresh") return [`📌 Pins are current (${result.total}).`];
  const lines = [`📌 Pins extracted: ${result.added} new, ${result.filled} locale entries filled, ${result.dropped} dropped, ${result.total} total.`];
  for (const step of result.steps) {
    const usage = step.telemetry == null
      ? ""
      : ` (${step.telemetry.inputTokens} in, ${step.telemetry.outputTokens} out, ${step.telemetry.durationMs}ms${step.telemetry.providerCostUsd == null ? "" : `, $${step.telemetry.providerCostUsd.toFixed(4)}`})`;
    lines.push(`   ${step.role} ${step.model}: ${step.error ?? `${step.proposed} pins`}${usage}`);
  }
  return lines;
}

/**
 * Entry point for the CLI and the candidate runner: resolve the models
 * (subject to the repository cost policy) and bring one post's pins up to
 * date. Model configs are only resolved when an extraction is needed.
 */
export function ensurePinsForPost(options: {
  slug: string;
  sourcePath: string;
  models?: string[];
  refresh?: boolean;
  dryRun?: boolean;
  timeoutMs?: number;
  repoRoot?: string;
}): Promise<EnsurePinsResult> {
  const models = (options.models == null || options.models.length === 0 ? [...DEFAULT_PIN_MODELS] : options.models)
    .slice(0, MAX_PIN_MODELS);
  return ensurePins({
    sourcePath: options.sourcePath,
    refresh: options.refresh,
    dryRun: options.dryRun,
    lockDir: pinsLockDir(options.repoRoot ?? process.cwd(), options.slug),
    calls: () => models.map((input) => {
      const config = resolveLlmConfig(input, {
        maxTokens: 24_000,
        timeoutMs: options.timeoutMs ?? 600_000,
        reasoningEffort: "medium",
      });
      return {
        model: createOpenRouterChatModel(config),
        modelId: config.modelId,
        temperature: config.temperature,
        maxOutputTokens: config.maxTokens,
        timeoutMs: config.timeoutMs,
        providerOptions: config.providerOptions,
      };
    }),
  });
}
