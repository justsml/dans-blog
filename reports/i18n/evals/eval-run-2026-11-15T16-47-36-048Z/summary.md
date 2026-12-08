# Translation Eval Run — 2026-11-15T16-47-36-048Z

**1 passed, 0 failed** | total cost $0.00000
Experiment: concept-sheet-staged-2026-11-15
Variant: stage2-hindi-reviewed
Models: deepseek/deepseek-v4.1-flash, anthropic/claude-haiku-5.5
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-15T16-47-36-048Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | no-fate-but-what-we-bill | hi | deepseek/deepseek-v4.1-flash | ✓ | 95.2 | 90.5 | 100 | 90 | 86 | 93 | 100 | 75✗ | 84 | 97 | 89 | 85 | $0.00000 | translation-article-no-fate-but-what-we-bill-hi-deepseek-deepseek-v4.1-flash-assembled |

## Score Details

### article:no-fate-but-what-we-bill · hi · deepseek/deepseek-v4.1-flash ✓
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
| judge:readability | 84 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 90 | ✓ | |
| judge:relevance | 97 | ✓ | |
| judge:translationQuality | 85 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 86 | ✓ | |
| judge:languagePurity | 93 | ✓ | |
| judge:overall | 91 | ✓ | The sole selectable candidate preserves the headings, figures, imports, asset paths, and code, while retaining the main  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: The source describes a recurring doubling time, not merely one doubling over a seven-month interval. | medium: C |