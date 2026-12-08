/**
 * Have frontier models read a post and pin its idioms, puns, and cultural
 * references for every locale (see pin-extraction.ts).
 *
 *   bun run i18n:pins -- --slug no-fate-but-what-we-bill
 *   bun run i18n:pins -- --slugs a,b --models openrouter/anthropic/claude-opus-5.5
 *
 * Flags:
 *   --slug / --slugs   posts to read (default: every post that needs it)
 *   --models a,b       extractor, then an optional reviewer (max 2)
 *   --refresh          re-read even when the pins already match the source
 *   --dry-run          list what would be read, call nothing
 *   --timeout-seconds  per model call (default 600)
 */
import { existsSync, readFileSync } from "node:fs";
import { collectSourcePostSlugs } from "./corpus-inventory.ts";
import { assertNoOutOfCreditMarker } from "./out-of-credit.ts";
import { DEFAULT_PIN_MODELS, MAX_PIN_MODELS, describePinExtraction, ensurePinsForPost } from "./pin-extraction.ts";
import { loadPinsFile, pinsNeedExtraction } from "./pins.ts";
import { getPostPaths, optionalString, parseArgs, parseList, relativeToRepo } from "./utils.ts";

const options = parseArgs();
const refresh = options.refresh === true;
const dryRun = options["dry-run"] === true;
const models = parseList(optionalString(options, "models"), [...DEFAULT_PIN_MODELS]);
if (models.length > MAX_PIN_MODELS) {
  throw new Error(`--models takes at most ${MAX_PIN_MODELS} models (extractor, reviewer).`);
}
const timeoutSeconds = Number(optionalString(options, "timeout-seconds") ?? 600);
const requestedSlug = optionalString(options, "slug");
const requested = parseList(optionalString(options, "slugs"), requestedSlug == null ? [] : [requestedSlug]);
const slugs = requested.length > 0 ? requested : collectSourcePostSlugs().sort((a, b) => b.localeCompare(a));

const pending = slugs
  .map((slug) => ({ slug, sourcePath: getPostPaths(slug, "es").sourcePath }))
  .filter(({ slug, sourcePath }) => {
    if (!existsSync(sourcePath)) throw new Error(`Source file not found for ${slug}: ${sourcePath}`);
    return refresh || pinsNeedExtraction(loadPinsFile(sourcePath), readFileSync(sourcePath, "utf8"));
  });

console.log(`${pending.length} of ${slugs.length} post(s) need pin extraction. Models: ${models.join(" -> ")}`);
if (dryRun) {
  for (const { slug, sourcePath } of pending) console.log(`- ${slug} (${relativeToRepo(sourcePath)})`);
  process.exit(0);
}

let failures = 0;
for (const { slug, sourcePath } of pending) {
  assertNoOutOfCreditMarker();
  console.log(`\n${slug}`);
  try {
    const result = await ensurePinsForPost({ slug, sourcePath, models, refresh, timeoutMs: timeoutSeconds * 1000 });
    for (const line of describePinExtraction(result)) console.log(line);
    if (result.path != null) console.log(`   ${relativeToRepo(result.path)}`);
  } catch (error) {
    failures += 1;
    console.error(`   failed: ${error instanceof Error ? error.message : String(error)}`);
  }
}
process.exitCode = failures > 0 ? 1 : 0;
