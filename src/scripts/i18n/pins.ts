/**
 * Per-article pinned adaptations: author-approved decisions about how a
 * cultural reference, pun, or idiom in the English source should land in each
 * locale.
 *
 * The concept sheet is model-written and regenerated whenever the source hash
 * changes, so it cannot hold a human decision. Pins live in `i18n-pins.json`
 * beside the English `index.mdx`, are committed with the post, and are
 * rendered into every translation prompt (and shown to the judge and the
 * scorers) ahead of the model's own instincts.
 *
 * Pins come from two places: the author writes them by hand, and
 * pin-extraction.ts has frontier models propose the rest. Either way the
 * committed file is the decision; nothing downstream re-derives it.
 */

import { createHash } from "node:crypto";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import matter from "gray-matter";
import { z } from "zod";
import { ACTIVE_LOCALES, LOCALE_LABELS, type ActiveLocale } from "../../shared/i18n.ts";

export const PINS_FILE_NAME = "i18n-pins.json";

const LocalePinSchema = z.object({
  /** Exact rendering every translator must use, verbatim. */
  text: z.string().trim().min(1).optional(),
  /** Guidance for this locale when no exact rendering is pinned. */
  note: z.string().trim().min(1).optional(),
}).strict().refine((pin) => pin.text != null || pin.note != null, {
  message: "A locale pin needs `text` or `note`.",
});

const PinSchema = z.object({
  /** Exact English wording as it appears in the source (body or frontmatter). */
  source: z.string().trim().min(1),
  /** What is being referenced, for a translator who has never met it. */
  reference: z.string().trim().min(1).optional(),
  /** The job the line does, so an adaptation can keep the effect. */
  intent: z.string().trim().min(1),
  /** What to do in any locale without its own entry. */
  fallback: z.string().trim().min(1),
  locales: z.partialRecord(z.enum(ACTIVE_LOCALES), LocalePinSchema).default({}),
  /** Who proposed the pin. Absent means the author wrote it by hand. */
  origin: z.enum(["author", "model"]).optional(),
}).strict();

const ExtractionSchema = z.object({
  /** hashPinsSource() of the English post the models last read. */
  sourceHash: z.string().trim().min(1),
  models: z.array(z.string().trim().min(1)),
  extractedAt: z.string().trim().min(1),
}).strict();

export const PinsFileSchema = z.object({
  extraction: ExtractionSchema.optional(),
  pins: z.array(PinSchema),
}).strict();

export type Pin = z.infer<typeof PinSchema>;
export type PinsFile = z.infer<typeof PinsFileSchema>;
export type PinsExtraction = z.infer<typeof ExtractionSchema>;

export function getPinsPath(sourcePath: string) {
  return join(dirname(sourcePath), PINS_FILE_NAME);
}

/**
 * Pins for the post whose English source is at `sourcePath`. A missing file
 * means no pins; an invalid one throws, because a silently ignored pin is
 * worse than a failed run.
 */
export function loadPins(sourcePath: string): Pin[] {
  return loadPinsFile(sourcePath)?.pins ?? [];
}

/** The whole pins file, or undefined when the post has none. */
export function loadPinsFile(sourcePath: string): PinsFile | undefined {
  const path = getPinsPath(sourcePath);
  if (!existsSync(path)) return undefined;
  const parsed = PinsFileSchema.safeParse(JSON.parse(readFileSync(path, "utf8")));
  if (!parsed.success) {
    throw new Error(`Invalid ${path}: ${parsed.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join("; ")}`);
  }
  return parsed.data;
}

export function writePinsFile(sourcePath: string, file: PinsFile) {
  const path = getPinsPath(sourcePath);
  const contents = JSON.stringify(PinsFileSchema.parse(file), null, 2) + "\n";
  // Write-then-rename so a concurrent translator never reads half a file.
  const tempPath = `${path}.${process.pid}.tmp`;
  writeFileSync(tempPath, contents, "utf8");
  renameSync(tempPath, path);
  return path;
}

/**
 * Hash of what a reader sees: title, subtitle, and body. Other frontmatter
 * (dates, tags, images) cannot add an idiom, so it must not trigger a re-read.
 */
export function hashPinsSource(sourceRaw: string) {
  const parsed = matter(sourceRaw);
  const visible = [parsed.data.title ?? "", parsed.data.subTitle ?? "", parsed.content.trim()].join("\n\u0000\n");
  return createHash("sha256").update(visible).digest("hex").slice(0, 16);
}

/** True when the models have not read this version of the post. */
export function pinsNeedExtraction(file: PinsFile | undefined, sourceRaw: string) {
  return file?.extraction?.sourceHash !== hashPinsSource(sourceRaw);
}

/**
 * Fold model proposals into the pins already on file. A decision on file is
 * never overwritten: a proposal for an existing `source` may only add locales
 * that pin does not cover yet. Model pins whose source left the post are
 * dropped; orphaned author pins stay so content:check can flag them.
 */
export function mergePins(existing: Pin[], proposed: Pin[], sourceRaw: string): { pins: Pin[]; added: number; filled: number; dropped: number } {
  const kept = existing.filter((pin) => pin.origin !== "model" || sourceRaw.includes(pin.source));
  const bySource = new Map(kept.map((pin, index) => [pin.source, index]));
  const pins = kept.map((pin) => ({ ...pin, locales: { ...pin.locales } }));
  let added = 0;
  let filled = 0;

  for (const proposal of proposed) {
    const index = bySource.get(proposal.source);
    if (index == null) {
      bySource.set(proposal.source, pins.length);
      pins.push({ ...proposal, origin: "model" });
      added += 1;
      continue;
    }
    const target = pins[index];
    for (const locale of ACTIVE_LOCALES) {
      const local = proposal.locales[locale];
      if (local != null && target.locales[locale] == null) {
        target.locales[locale] = local;
        filled += 1;
      }
    }
  }

  return { pins, added, filled, dropped: existing.length - kept.length };
}

/** Pins whose `source` text no longer occurs in the English post. */
export function findOrphanedPins(pins: Pin[], sourceRaw: string): Pin[] {
  return pins.filter((pin) => !sourceRaw.includes(pin.source));
}

export interface PinViolation {
  source: string;
  expected: string;
}

function normalizeForPinMatch(value: string) {
  return value.normalize("NFKC").toLocaleLowerCase().replace(/\s+/g, " ");
}

/**
 * Exact renderings that are pinned for `locale` but missing from `output`.
 * Only `text` pins can be checked mechanically; notes are for the judge.
 */
export function findPinViolations(pins: Pin[], locale: ActiveLocale, sourceRaw: string, output: string): PinViolation[] {
  const haystack = normalizeForPinMatch(output);
  const violations: PinViolation[] = [];
  for (const pin of pins) {
    const expected = pin.locales[locale]?.text;
    if (expected == null || !sourceRaw.includes(pin.source)) continue;
    if (!haystack.includes(normalizeForPinMatch(expected))) {
      violations.push({ source: pin.source, expected });
    }
  }
  return violations;
}

/** Judge/scorer note listing the mechanical misses for one candidate. */
export function renderPinViolations(violations: PinViolation[], label = "this candidate"): string | undefined {
  if (violations.length === 0) return undefined;
  return [
    `PIN CHECK (mechanical): ${label} is missing ${violations.length} exact pinned rendering(s). Each one is at least a medium-priority fix; give the exact match/replacement that puts the pinned text in place.`,
    ...violations.map((violation) => `- ${JSON.stringify(violation.source)} must appear as ${JSON.stringify(violation.expected)}`),
  ].join("\n");
}

/** Binding prompt block; deterministic so it stays inside the cached prefix. */
export function renderPins(pins: Pin[], locale: ActiveLocale): string | undefined {
  if (pins.length === 0) return undefined;
  const language = LOCALE_LABELS[locale];
  const lines = [
    `PINNED ADAPTATIONS (binding; these override the concept sheet and a literal reading):`,
    `Each entry is a cultural reference, pun, or idiom in the English source. Where an exact ${language} rendering is given, use it verbatim. Otherwise follow the guidance and keep the stated intent; never explain the joke in the prose.`,
  ];
  for (const pin of pins) {
    lines.push(`- ${JSON.stringify(pin.source)}`);
    if (pin.reference) lines.push(`  Reference: ${pin.reference}`);
    lines.push(`  Intent: ${pin.intent}`);
    const local = pin.locales[locale];
    if (local?.text) lines.push(`  Use exactly: ${JSON.stringify(local.text)}`);
    if (local?.note) lines.push(`  ${language}: ${local.note}`);
    if (local == null) lines.push(`  ${language}: ${pin.fallback}`);
  }
  return lines.join("\n");
}

/**
 * Everything a scorer needs about one candidate: the binding pins for the
 * locale and, when exact renderings are missing, the mechanical check.
 */
export function renderPinsForScoring(options: {
  sourcePath: string;
  sourceRaw: string;
  locale: ActiveLocale;
  candidate: string;
}): string | undefined {
  const pins = loadPins(options.sourcePath);
  return joinPromptBlocks(
    renderPins(pins, options.locale),
    renderPinViolations(findPinViolations(pins, options.locale, options.sourceRaw, options.candidate)),
  );
}

/** Concept sheet and pins as one cached prompt block. */
export function joinPromptBlocks(...blocks: Array<string | undefined>): string | undefined {
  const present = blocks.filter((block): block is string => block != null && block !== "");
  return present.length === 0 ? undefined : present.join("\n\n");
}
