import { describe, expect, test } from "bun:test";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { LOCALE_LABELS } from "../../shared/i18n.ts";
import { buildPinExtractionPrompt, buildPinReviewPrompt, parsePinProposals } from "./pin-extraction.ts";
import {
  findOrphanedPins,
  findPinViolations,
  hashPinsSource,
  joinPromptBlocks,
  loadPins,
  mergePins,
  pinsNeedExtraction,
  renderPinViolations,
  renderPins,
  type Pin,
} from "./pins.ts";

const PINS: Pin[] = [
  {
    source: "reading tea leaves",
    reference: "Fortune-telling from tea dregs.",
    intent: "Guessing from residue instead of evidence.",
    fallback: "Use the local fortune-telling idiom.",
    locales: {
      de: { text: "Kaffeesatzleserei" },
      ru: { note: "Use the coffee-grounds idiom." },
    },
  },
];

function withPost(pinsJson: string | undefined, run: (sourcePath: string) => void) {
  const dir = mkdtempSync(join(tmpdir(), "pins-"));
  try {
    if (pinsJson != null) writeFileSync(join(dir, "i18n-pins.json"), pinsJson);
    run(join(dir, "index.mdx"));
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

describe("loadPins", () => {
  test("a post without a pins file has no pins", () => {
    withPost(undefined, (sourcePath) => expect(loadPins(sourcePath)).toEqual([]));
  });

  test("reads the pins beside the English source", () => {
    withPost(JSON.stringify({ pins: PINS }), (sourcePath) => expect(loadPins(sourcePath)).toEqual(PINS));
  });

  test("rejects an unknown locale instead of ignoring it", () => {
    const bad = { pins: [{ ...PINS[0], locales: { xx: { text: "nope" } } }] };
    withPost(JSON.stringify(bad), (sourcePath) => expect(() => loadPins(sourcePath)).toThrow(/Invalid/));
  });

  test("rejects a locale pin with neither text nor note", () => {
    const bad = { pins: [{ ...PINS[0], locales: { de: {} } }] };
    withPost(JSON.stringify(bad), (sourcePath) => expect(() => loadPins(sourcePath)).toThrow(/text.*note/));
  });
});

describe("renderPins", () => {
  test("renders nothing when there are no pins", () => {
    expect(renderPins([], "de")).toBeUndefined();
  });

  test("an exact rendering is binding for its locale", () => {
    const block = renderPins(PINS, "de")!;
    expect(block).toContain('"reading tea leaves"');
    expect(block).toContain('Use exactly: "Kaffeesatzleserei"');
    expect(block).not.toContain("local fortune-telling idiom");
  });

  test("a locale note replaces the fallback", () => {
    const block = renderPins(PINS, "ru")!;
    expect(block).toContain(`${LOCALE_LABELS.ru}: Use the coffee-grounds idiom.`);
    expect(block).not.toContain("Use exactly");
  });

  test("a locale without an entry gets the fallback", () => {
    expect(renderPins(PINS, "ja")).toContain(`${LOCALE_LABELS.ja}: Use the local fortune-telling idiom.`);
  });
});

test("findOrphanedPins reports pins whose source text was edited away", () => {
  expect(findOrphanedPins(PINS, "we stopped reading tea leaves")).toEqual([]);
  expect(findOrphanedPins(PINS, "we stopped guessing")).toEqual(PINS);
});

test("joinPromptBlocks skips missing blocks", () => {
  expect(joinPromptBlocks(undefined, "pins")).toBe("pins");
  expect(joinPromptBlocks("sheet", "pins")).toBe("sheet\n\npins");
  expect(joinPromptBlocks(undefined, undefined)).toBeUndefined();
});

describe("mergePins", () => {
  const SOURCE = "We are reading tea leaves and it goes up to 11.";
  const proposal = (source: string, locales: Pin["locales"] = {}): Pin => ({
    source, intent: "i", fallback: "f", locales,
  });

  test("a new proposal is added and marked as the model's", () => {
    const merged = mergePins(PINS, [proposal("up to 11")], SOURCE);
    expect(merged.added).toBe(1);
    expect(merged.pins.at(-1)).toMatchObject({ source: "up to 11", origin: "model" });
  });

  test("a proposal for a pin on file only fills locales it lacks", () => {
    const merged = mergePins(PINS, [proposal("reading tea leaves", {
      de: { text: "Teeblätter lesen" },
      fr: { note: "marc de café" },
    })], SOURCE);
    expect(merged.added).toBe(0);
    expect(merged.filled).toBe(1);
    expect(merged.pins[0].locales.de).toEqual({ text: "Kaffeesatzleserei" });
    expect(merged.pins[0].locales.fr).toEqual({ note: "marc de café" });
    expect(merged.pins[0].intent).toBe(PINS[0].intent);
    expect(PINS[0].locales.fr).toBeUndefined();
  });

  test("drops a model pin whose source left the post, keeps the author's", () => {
    const stale: Pin[] = [
      { ...proposal("gone forever"), origin: "model" },
      proposal("also gone"),
    ];
    const merged = mergePins(stale, [], SOURCE);
    expect(merged.dropped).toBe(1);
    expect(merged.pins.map((pin) => pin.source)).toEqual(["also gone"]);
  });
});

describe("extraction freshness", () => {
  const post = (title: string, body: string, tags = "a") => `---\ntitle: ${title}\ntags: [${tags}]\n---\n${body}\n`;

  test("only reader-visible text changes the hash", () => {
    expect(hashPinsSource(post("T", "Body"))).toBe(hashPinsSource(post("T", "Body", "b")));
    expect(hashPinsSource(post("T", "Body"))).not.toBe(hashPinsSource(post("T2", "Body")));
    expect(hashPinsSource(post("T", "Body"))).not.toBe(hashPinsSource(post("T", "Body!")));
  });

  test("a hand-written file with no extraction stamp still needs a read", () => {
    const source = post("T", "Body");
    expect(pinsNeedExtraction(undefined, source)).toBe(true);
    expect(pinsNeedExtraction({ pins: PINS }, source)).toBe(true);
    const stamp = { sourceHash: hashPinsSource(source), models: ["m"], extractedAt: "2026-11-13T00:00:00Z" };
    expect(pinsNeedExtraction({ extraction: stamp, pins: PINS }, source)).toBe(false);
    expect(pinsNeedExtraction({ extraction: stamp, pins: PINS }, post("T", "New body"))).toBe(true);
  });
});

describe("findPinViolations", () => {
  const SOURCE = "This is reading tea leaves.";

  test("flags a missing exact rendering, ignoring case and spacing", () => {
    expect(findPinViolations(PINS, "de", SOURCE, "Das ist reine  kaffeesatzleserei.")).toEqual([]);
    expect(findPinViolations(PINS, "de", SOURCE, "Das ist Teeblattlesen.")).toEqual([
      { source: "reading tea leaves", expected: "Kaffeesatzleserei" },
    ]);
  });

  test("notes and orphaned pins cannot be checked mechanically", () => {
    expect(findPinViolations(PINS, "ru", SOURCE, "anything")).toEqual([]);
    expect(findPinViolations(PINS, "de", "No idiom here.", "anything")).toEqual([]);
  });

  test("renders the misses as fixes for the judge", () => {
    expect(renderPinViolations([])).toBeUndefined();
    const note = renderPinViolations(findPinViolations(PINS, "de", SOURCE, "nichts"), "candidate A")!;
    expect(note).toContain("candidate A");
    expect(note).toContain('"Kaffeesatzleserei"');
  });
});

describe("parsePinProposals", () => {
  const SOURCE = "---\ntitle: Trust, but Throttle\n---\nIt goes up to 11, obviously.\n";

  test("keeps usable pins and drops invented or duplicate ones", () => {
    const reply = "```json\n" + JSON.stringify({
      pins: [
        { source: "up to 11", reference: "Spinal Tap", intent: "Excess as a feature.", fallback: "Keep the number.", locales: { ja: { note: "Keep 11." }, de: { text: " bis 11 " }, xx: { note: "?" }, fr: {} } },
        { source: "up to 11", intent: "dupe" },
        { source: "not in the article", intent: "invented" },
        { source: "Trust, but Throttle", intent: "" },
      ],
    }) + "\n```";
    expect(parsePinProposals(reply, SOURCE)).toEqual([{
      source: "up to 11",
      reference: "Spinal Tap",
      intent: "Excess as a feature.",
      fallback: "Keep the number.",
      locales: { ja: { note: "Keep 11." }, de: { text: "bis 11" } },
    }]);
  });

  test("an unparseable reply fails loudly", () => {
    expect(() => parsePinProposals("Sorry, I can't.", SOURCE)).toThrow(/JSON/);
  });
});

describe("extractPinProposals prompts", () => {
  test("the extractor is told what is already decided", () => {
    const prompt = buildPinExtractionPrompt("SOURCE TEXT", PINS);
    expect(prompt.dynamic).toContain('"reading tea leaves" (locales already decided: de, ru)');
    expect(prompt.dynamic).toContain("SOURCE TEXT");
    expect(prompt.stable).toContain("Never invent a quotation");
  });

  test("the reviewer gets the draft without bookkeeping fields", () => {
    const prompt = buildPinReviewPrompt("SOURCE TEXT", [], [{ ...PINS[0], origin: "model" }]);
    expect(prompt.dynamic).toContain("Kaffeesatzleserei");
    expect(prompt.dynamic).not.toContain('"origin"');
  });
});
