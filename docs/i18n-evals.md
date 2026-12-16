# i18n Eval Suite

Offline eval harness for the translation pipeline. Runs real LLM inferences with cheap models against real corpus articles, scores outputs with deterministic integrity checks plus a lightweight LLM judge, and records results to `reports/i18n/evals/`.

Works offline (JSONL + markdown) or with Langfuse when `LANGFUSE_PUBLIC_KEY` and `LANGFUSE_SECRET_KEY` are set.

## Langfuse integration

Set `LANGFUSE_PUBLIC_KEY`, `LANGFUSE_SECRET_KEY` and `LANGFUSE_BASE_URL` in `.env` and every eval case is wrapped in a Langfuse observation by `tracedEval` (`src/scripts/i18n/ai-sdk.ts`). Each (input × model) pair becomes a scored row, and the case's LLM generations nest under it with token usage and cost. Without the keys, everything runs offline as before.

## When to run

- After editing any prompt in `src/scripts/i18n/prompts.ts`
- After editing judge prompt builders in `src/scripts/i18n/judge-utils.ts`
- After creating or changing translation-agent prompt profiles for translation or judging
- Before merging changes to translation or judge logic
- Periodically to catch prompt quality drift across model upgrades

## Quick start

```sh
# Dry-run: list cases without spending tokens
bun run i18n:eval -- --dry-run

# Run defaults (newest article + newest quiz, all active locales, five models)
bun run i18n:eval

# Multiple locales — each becomes its own set of eval cases
bun run i18n:eval -- --locales es,hi,ja,ru,de,fr,it,ar,he,zh

# Compare multiple models in parallel against the same inputs
bun run i18n:eval -- --models openrouter/qwen/qwen3-32b:nitro,openrouter/deepseek/deepseek-v4.1-flash

# Full matrix: multiple locales × multiple models
bun run i18n:eval -- --locales es,ja --models openrouter/qwen/qwen3-32b:nitro,openrouter/deepseek/deepseek-v4.1-flash

# Pin to one or more specific slugs
bun run i18n:eval -- --slug stop-hardcoding-your-prompts --locales es
bun run i18n:eval -- --slug stop-hardcoding-your-prompts,quiz-modern-css-2025 --locales es,ja

# One kind only
bun run i18n:eval -- --kind article
bun run i18n:eval -- --kind quiz --locales zh

# Override judge model
bun run i18n:eval -- --judge-model openrouter/google/gemini-3.8-flash

# Test a specific translation or judge prompt profile
bun run i18n:eval -- --translation-prompt-profile-id ja-deepseek-deepseek-v4.1-flash
bun run i18n:eval -- --judge-prompt-profile-id judge-quiz-ja-google-gemini-3-flash-preview

# Disable translation-agent prompt profiles for a clean legacy-prompt baseline
bun run i18n:eval -- --no-prompt-profile

# Also mirror streamed model chunks to stdout while writing stream artifacts
bun run i18n:eval -- --print-streams
```

## Flags

| Flag | Default | Description |
| --- | --- | --- |
| `--models` | five current defaults | Comma-separated translation models to compare in parallel |
| `--judge-model` | `gemini-3.8-flash` | Model used to score translations |
| `--locales` | all active locales | Comma-separated locales (`es,hi,ja,ru,de,fr,it,ar,he,zh`, …) — each is a separate eval axis |
| `--kind` | `all` | `article`, `quiz`, or `all` |
| `--slug` | — | Pin to one or more comma-separated slugs (auto-detects article vs quiz) |
| `--translation-prompt-profile-id` / `--prompt-profile-id` | active profile lookup | Force a specific translation prompt profile version |
| `--judge-prompt-profile-id` | active profile lookup | Force a specific judge/scoring prompt profile version |
| `--no-prompt-profile` | false | Disable translation-agent prompt profiles for this eval run |
| `--dry-run` | false | Print all cases and exit without calling any model |
| `--print-streams` | false | Mirror text deltas to stdout in addition to writing stream files |

## Multi-model, multi-locale comparison

All combinations of `--locales × --models` run in parallel via `Promise.all`. Each `(input × locale × model)` triple is an independent eval case scored by the same shared scorers, so results are directly comparable across any axis.

Default models: `openrouter/z-ai/glm-5.3-flash`, `openrouter/qwen/qwen3.8-max`, `openrouter/google/gemini-3.8-flash`, `openrouter/google/gemini-3.5-flash-lite`, and `openrouter/openai/gpt-6.1-sol` (low).
Model names resolve through `model-presets.ts` — short substrings like `nitro` or `flash` are accepted.

## Input: real corpus posts

The eval runner reads from the live `src/content/posts` corpus — no synthetic fixtures. By default it selects:

- The **newest visible, published non-quiz article**
- The **newest visible, published quiz**

Posts marked `draft: true`, `hidden: true`, `publish: false`, or `unlisted: true` are excluded. Future-dated posts are also excluded. Use `--slug` to pin to a specific article.

## Production concept sheets and pins

Pass `--concept-sheet` to exercise the production preparation path: frontier models bring each post's cultural pins up to date, then one concept sheet per source/locale is generated or reused by all candidate models. `--concept-sheet-model <model>` selects the sheet writer (default: Claude Haiku 5.5). Translation and judge prompts both receive the binding pins. Without the flag, the harness retains its lightweight baseline behavior.

`pins_prepared` and `concept_prepared` events retain preparation telemetry separately from translation and judge streams. Preparation and case observations carry the experiment/variant IDs to Langfuse. Count preparation, translation, and judge calls when comparing total cost; case-level cost alone is not the complete run cost. The evaluated posts are development data once their results have informed tuning.

For judge or normalization tuning, `--reuse-translations <run-directory>[,<later-run-directory>,...]` reuses the recorded model outputs after verifying the English source identity, then reapplies current normalization and fresh judging. Later runs take precedence. `--only-failed` limits the matrix to the latest failed cases in those runs. `--regenerate-cases <slug>:<locale>:<provider/model>,...` selectively retries a bad candidate; missing or truncated outputs are retried automatically. Reused translations record zero new generation usage and a `translation_reused` event linking the original stream. Reviewed exact patches may be retained as `translation_refined` events with their source hash, original stream, and judge evidence. This does not claim to test a changed translation prompt: omit reuse when testing translation-prompt changes.

`--escalate-model <model>` adds an independent adjudicator only when the cheap judge raises high-priority suggestions or returns malformed score JSON. Both responses remain in the log; deterministic integrity/MDX checks remain independent blockers. Long articles (over 12,000 source characters) use bounded `18p` chunks, while MiniMax retains `6p`. Each model request has a 240-second timeout, and output-limit termination is an explicit error rather than a vague JSON parsing failure.

Optional thinking is disabled for DeepSeek V4.1 Flash and Claude Haiku 5.5 in article eval translation calls and the chunked CLI's bare model defaults, matching the shared capability-based default. This avoids spending the output budget on hidden reasoning before producing a translation. The provider documents the [thinking-mode toggle](https://api-docs.deepseek.com/guides/thinking_mode/); `exclude=true` alone merely hides reasoning and does not disable it. Haiku 5.5 otherwise defaults to adaptive medium thinking; its [migration guide](https://openrouter.ai/docs/cookbook/evaluate-and-optimize/model-migrations/claude-5-5) confirms that thinking can be disabled. Frontier extraction/review and explicitly configured reasoning remain separate settings.

For an ingestion outage, `bun src/scripts/i18n/backfill-eval-langfuse.ts <run-directory>` recovers saved case outputs, generation outputs, usage, and scores into the verified `dans-blog` project without another inference. Recovery uses deterministic IDs, checks the destination for duplicates, and reads observations back before recording a receipt. It marks original request prompts and original trace IDs as unavailable rather than reconstructing them from current code.

## Outputs

Each run writes a summary plus one append-only JSONL log under `reports/i18n/evals/`:

```text
reports/i18n/evals/
└── eval-run-<ISO-timestamp>/       # folder per run
    ├── summary.md                  # human-readable markdown report with tables and graphs
    └── run.jsonl                   # stream events, raw text, errors, and case results
```

Translation and judge calls stream into `run.jsonl`. `stream_finished` rows
include the full raw text, while `stream_error` rows include partial text,
partial text length, and the error message. Use `tail -f
reports/i18n/evals/eval-run-…/run.jsonl` while a run is active, or add
`--print-streams` when stdout interleaving is acceptable.

Case result rows in `run.jsonl` use `event: "case_finished"` and include fields like:

```json
{
  "at": "2026-05-14T…",
  "event": "case_finished",
  "inputId": "article:stop-hardcoding-your-prompts:es",
  "kind": "article",
  "locale": "es",
  "slug": "stop-hardcoding-your-prompts",
  "model": "openrouter/openai/gpt-oss-120b:nitro",
  "passed": true,
  "overallScore": 0.87,
  "scores": [
    { "name": "frontmatter-preserved", "score": 1, "passed": true, "severity": "high" },
    { "name": "title-translated",       "score": 1, "passed": true, "severity": "medium" },
    { "name": "no-wrapper-text",        "score": 1, "passed": true, "severity": "high" },
    { "name": "judge:readability",       "score": 0.88, "passed": true, "severity": "low" },
    { "name": "judge:technicalAccuracy", "score": 0.91, "passed": true, "severity": "low" },
    { "name": "judge:coherence",         "score": 0.85, "passed": true, "severity": "low" },
    { "name": "judge:translationQuality","score": 0.87, "passed": true, "severity": "low" },
    { "name": "judge:mdxPreservation",   "score": 0.95, "passed": true, "severity": "low" },
    { "name": "judge:overall",           "score": 0.89, "passed": true, "severity": "medium",
      "details": "Strong technical accuracy, natural register…" }
  ],
  "judgeScores": {
    "readability": 88, "technicalAccuracy": 91, "coherence": 85,
    "translationQuality": 87, "mdxPreservation": 95, "judge:overall": 89
  },
  "durationMs": 4200,
  "inputTokens": 1100,
  "outputTokens": 680,
  "providerCostUsd": 0.00004,
  "streamId": "translation-article-stop-hardcoding-your-prompts-es-openai-gpt-oss-120b-nitro"
}
```

## Scoring model

Every scorer produces a named `Score` entry with `score` (0–1), `passed`, and `severity`. All scores are written to the JSONL and surfaced in the per-result breakdown table in the markdown summary. The overall score is the mean across all entries; a composite is also shown but does not hide the details.

### Deterministic scorers

Run by `runDeterministicScorers` in `eval-prompts.ts`, powered by `analyzeTranslationIntegrity` from `integrity-checks.ts`. No LLM calls.

| Scorer | Severity | What it checks |
| --- | --- | --- |
| `integrity:*` | high/medium/low | Structural issues from `analyzeTranslationIntegrity`: malformed locale asset paths, broken Gist paths, wrong locale component import depth, suspicious code-fence languages, quiz option/answer drift, LLM instruction leakage, code fence count, etc. |
| `heading-counts-by-level` | high | Counts H1-H6 headings in the English source post and compares each level against the generated translation |
| `frontmatter-preserved` | high | Output must start with `---` frontmatter delimiters |
| `title-translated` | medium | Frontmatter `title:` must not be identical to the English source title |
| `no-wrapper-text` | high | Output must not start with wrapper prose (`"Here is…"`, `"Sure!"`) or a raw fence |
| `mdx-syntax-parse` | high | Output must parse with the MDX compiler after frontmatter is stripped |

A case **fails** if any high- or medium-severity deterministic scorer fails, regardless of LLM score.

### LLM judge score

The judge model scores the translation on eight dimensions (0–100 each):

| Dimension | What it measures |
| --- | --- |
| `readability` | Native flow, idiom, sentence clarity |
| `technicalAccuracy` | Preserves technical meaning, constraints, warnings |
| `coherence` | Consistent terminology, argument flow |
| `relevance` | No hallucinated content, no omissions |
| `translationQuality` | Natural register + Dan's direct voice |
| `mdxPreservation` | MDX/JSX structural correctness |
| `culturalAdaptation` | Locale-appropriate cultural register |
| `languagePurity` | No untranslated reader-facing prose leaking through |

Each judge dimension becomes its own `judge:<dim>` scorer entry (severity `low` — individual dimensions don't block by themselves). A `judge:overall` entry (severity `medium`) carries the mean and the judge's rationale snippet. A case fails if `judge:overall` score < `minScore` (default: 72/100) or any high/medium deterministic scorer fails.

If the judge call fails entirely, a single `judge:overall` failure entry is recorded and the LLM threshold is skipped.

## Unit tests (offline, no LLM)

The companion test file `src/scripts/i18n/judge.test.ts` covers all pure functions in `judge-utils.ts` without any network calls:

```sh
bun test src/scripts/i18n/judge.test.ts
```

Covered areas:

- JSON extraction from bare output, fenced blocks, and usage-line-prefixed output
- `parseSelectedCommit` — SHA extraction from JSON and prose patterns
- Score normalization (clamping, rounding, missing keys, string coercion)
- Priority normalization (`critical → high`, unknown → undefined)
- Suggestion normalization — current schema and legacy `severity/current/suggested` schema
- Candidate selection with hint fallback
- Escalation logic — all signal paths including multilingual disagree markers
- All four prompt builder functions — presence of required instructions, locale/slug substitution, hint-commit behavior

## Key source files

| File | Role |
| --- | --- |
| `src/scripts/i18n/eval-prompts.ts` | Eval runner — corpus selection, scorers, LLM calls, reporting |
| `src/scripts/i18n/integrity-checks.ts` | Deterministic structural integrity checks used by scorers |
| `src/scripts/i18n/judge-utils.ts` | Pure functions shared by `judge.ts` and `eval-prompts.ts` |
| `src/scripts/i18n/judge.ts` | Production judge script |
| `src/scripts/i18n/prompts.ts` | Translation prompt builders (`buildSystemPrompt`, `buildUserPrompt`) |
| `src/scripts/i18n/judge.test.ts` | Offline unit tests for judge scoring loop |
| `reports/i18n/evals/` | Eval run folders with `summary.md` and `run.jsonl` |

## Matched translation-judge comparison

`bun run i18n:judge:benchmark` compares judges on frozen inputs without generating
or promoting translations. The default set includes GPT-6 Luna, GPT-5.6 Luna,
Gemini 3.8 Flash, Gemini 3.5 Flash Lite, DeepSeek v4.1 Flash, GLM 5.3 Flash/FlashX,
and Opus 5.5. The catalog is fetched once and saved; `--catalog <path>` supplies
an existing snapshot. These are explicitly requested benchmark judges, separate
from the inexpensive translation-generation allowlist.

```bash
bun run i18n:judge:benchmark -- --out reports/i18n/judge-benchmarks/my-run \
  --phase baseline --split calibration
bun run i18n:judge:benchmark -- --out reports/i18n/judge-benchmarks/my-run \
  --phase medium --split calibration --models openai/gpt-6-luna --effort medium
bun run i18n:judge:benchmark -- --out reports/i18n/judge-benchmarks/my-run \
  --phase heldout --split heldout --models openai/gpt-6-luna
bun run i18n:judge:benchmark:report -- reports/i18n/judge-benchmarks/my-run
```

`--split corpus` sends three saved repository translations and their English
source to OpenRouter; use public or otherwise authorized content. Fixtures are
saved on the first run and reused unchanged. `--tuning <json>` accepts a
`JudgePromptTuning` overlay. Phase names cannot be reused, preventing accidental
overwrites. Each call saves its prompt, raw response, usage, latency, and result;
failures remain in the denominator. Four concurrent calls use no automatic
retries. All model names in this command route through OpenRouter.

The report recognizes `baseline`, `corpus`, `calibrated-corpus`,
`calibration-medium`, and `calibration-site-rules` phase names. Use those names
for a complete comparison report. Catalog estimates, provider credits, and
upstream costs are separate; completion tokens already include reasoning.
A small synthetic accuracy check and agreement with Opus are not substitutes
for independently reviewed translation quality. The September 22 pilot and its
limitations are recorded under `reports/i18n/judge-benchmarks/2026-09-22/`.

The comparison also includes GPT-6 Astra and Sol. To add models to an existing
run without replacing its earlier phase artifacts, give the new invocation a
unique `--phase` and the matching report `--cohort` (`baseline`, `corpus`, or
`calibrated-corpus`). Supply a refreshed `--catalog` containing the new IDs.
`--effort lowest` reads each model's supported efforts from that catalog: Sol
uses `none`, while Astra requires `low`. Resolved settings and the catalog
snapshot are saved per phase, and reports show the settings beside model names.
GPT-6 Terra was unavailable in both catalogs on September 22 and was not
substituted with GPT-5.6 Terra.

Judge benchmarking and the core `scoreTranslation` function now default to
24,000 output tokens, including reasoning. Use `--max-output-tokens 8000` to
reproduce the original comparison budget. `--fixture <id>` selects a single
frozen row for a targeted retry; give changed-budget retries their own phase
and `--cohort output-limit-recovery` so the report keeps the original failures
and shows recovery separately.

To freeze ten additional low-scoring translations, run:

```bash
bun src/scripts/i18n/judge-benchmark-fixtures.ts reports/i18n/judge-benchmarks/my-run
bun run i18n:judge:benchmark -- --out reports/i18n/judge-benchmarks/my-run \
  --phase lowest10-calibrated --cohort lowest10-calibrated --split lowest-scoring \
  --fixtures reports/i18n/judge-benchmarks/my-run/fixtures-lowest10.json \
  --tuning reports/i18n/judge-benchmarks/my-run/site-conventions.json
```

The selector uses the latest score record per slug/locale from
`reports/translations-log.jsonl`, sorts by score with stable slug/locale ties,
excludes the existing corpus, and freezes full current texts plus hashes.
Selection scores are historical metadata, not expected answers. Missing files
or malformed timestamps stop selection rather than silently changing the
cohort. Verify public status or authorization before submitting newly selected
texts. `--fixtures` accepts a separate frozen file without changing earlier
fixture hashes. The report writes `lowest10-summary.md` and includes the same
section in the main summary; it keeps this larger-input 16k cohort separate.

To retry only capped rows from that completed phase, use a unique phase name,
`--cohort lowest10-limit-retry`, and
`--retry-limits-of lowest10-calibrated`, with the same fixture file, split,
tuning, reasoning setting, and an explicit `--max-output-tokens 16000` to reproduce the old cap. The runner rejects fixture, tuning, or reasoning drift and
selects only model/fixture pairs with an output-limit failure. Each retry is a
new preserved attempt; it never replaces original comparison statistics.

### September 22 Qwen expansion and reasoning defaults

The default benchmark now includes Qwen 3.8 Flash and Qwen 3.8 27B. Every model defaults to `--effort lowest`: optional thinking is
explicitly disabled with `reasoning.enabled=false`; mandatory thinking uses
its lowest catalog-listed effort. `exclude=true` only hides reasoning and is
not used as a substitute for disabling it. Explicit effort and token overrides
still take precedence.

Core model defaults use the dated `core/reasoning-capabilities.json` snapshot
from OpenRouter's public model catalog. Unknown models require a catalog refresh
or an explicit effort; they do not silently fall back to a provider's default.
The benchmark resolves capabilities from its saved or supplied `--catalog`.
Refresh the snapshot from `https://openrouter.ai/api/v1/models` when adding a
model; retain the fetch date and per-model `reasoning` metadata (including null
for non-reasoning models). First-party OpenAI defaults use the same model-name
capabilities; recheck first-party availability separately.

The full matched 24k comparison and prior-limit recovery attempts are retained
under `reports/i18n/judge-benchmarks/2026-09-22/qwen-24k/`. Previous 8k/16k runs
remain historical evidence and must not be pooled into the new comparison.

### October 2 GPT-6.1 Sol calibration

The new model uses low reasoning, omits unsupported sampling controls, and has separately dated capabilities/prices. New benchmark matrices reject unavailable models, missing output prices, prohibited model tiers, and unsupported reasoning settings before inference. Astra and Fable remain in historical reports but are excluded from active eval presets at their verified $50/M output prices. Active panels use allowed Sol/Opus/Sonnet models and preserve distinct identities.

Reproduce the post-calibration frozen-input comparison in a **new output directory**:

```sh
bun src/scripts/i18n/judge-benchmark.ts \
  --out reports/i18n/judge-benchmarks/NEW-RUN \
  --fixtures reports/i18n/judge-benchmarks/2026-10-02-gpt61-low/fresh-heldout.json \
  --phase fresh-heldout --split heldout \
  --models openai/gpt-6.1-sol,google/gemini-3.8-flash \
  --effort low --max-output-tokens 6000
```

This command makes paid calls. The original run also retained an unchanged-prompt baseline, repository-contract calibration, five immutable synthetic-consensus references, and article/quiz translation canaries. [Results and limits](../reports/i18n/judge-benchmarks/2026-10-02-gpt61-low/summary.md). The fresh cases support basic defect detection and false-positive checks; they are not independent native-speaker quality ratings or evidence that Sol exceeds Gemini.
