# Translation Eval Run — 2026-11-15T16-46-11-767Z

**0 passed, 1 failed** | total cost $0.01376
Experiment: concept-sheet-staged-2026-11-15
Variant: stage2-hindi-no-thinking
Models: deepseek/deepseek-v4.1-flash, anthropic/claude-haiku-5.5
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-15T16-46-11-767Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | no-fate-but-what-we-bill | hi | deepseek/deepseek-v4.1-flash | ✗ | 89.7 | 87.6 | 0✗ | 85 | 77 | 90 | 100 | 75✗ | 81 | 97 | 89 | 82 | $0.01376 | translation-article-no-fate-but-what-we-bill-hi-deepseek-deepseek-v4.1-flash-assembled |

## Score Details

### article:no-fate-but-what-we-bill · hi · deepseek/deepseek-v4.1-flash ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=6, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 81 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 85 | ✓ | |
| judge:relevance | 97 | ✓ | |
| judge:translationQuality | 82 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 77 | ✓ | |
| judge:languagePurity | 90 | ✓ | |
| judge:overall | 88 | ✓ | The only selectable candidate preserves the article's content, technical caveats, code, heading counts, figures, imports |
| judge:blocking-suggestions | 0 | ✗ medium | high: The title changes billing someone into paying the bill, reversing the central pun. This also breaks the binding ca |
| judge:medium-suggestions | 75 | ✗ low | medium: The current sentence mixes an active subject with an intransitive verb, making the closing billing metaphor ungr |