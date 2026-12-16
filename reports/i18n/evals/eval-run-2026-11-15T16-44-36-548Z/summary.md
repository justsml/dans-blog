# Translation Eval Run — 2026-11-15T16-44-36-548Z

**6 passed, 1 failed** | total cost $0.00000
Experiment: concept-sheet-staged-2026-11-15
Variant: stage2-targeted-fixes
Models: deepseek/deepseek-v4.1-flash, anthropic/claude-haiku-5.5
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-15T16-44-36-548Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | no-fate-but-what-we-bill | es | deepseek/deepseek-v4.1-flash | ✓ | 97.4 | 96.3 | 100 | 97 | 96 | 98 | 100 | 75✗ | 91 | 99 | 96 | 93 | $0.00000 | translation-article-no-fate-but-what-we-bill-es-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | hi | deepseek/deepseek-v4.1-flash | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-no-fate-but-what-we-bill-hi-chunk-1-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | hi | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 96.4 | 100 | 96 | 94 | 96 | 100 | 100 | 95 | 96 | 98 | 96 | $0.00000 | translation-article-no-fate-but-what-we-bill-hi-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | de | deepseek/deepseek-v4.1-flash | ✓ | 98.5 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-de-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | fr | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-fr-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | it | deepseek/deepseek-v4.1-flash | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-it-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | he | anthropic/claude-haiku-5.5 | ✓ | 99.0 | 97.5 | 100 | 95 | 95 | 100 | 100 | 100 | 95 | 100 | 100 | 95 | $0.00000 | translation-article-no-fate-but-what-we-bill-he-anthropic-claude-haiku-5.5-assembled |

## Score Details

### article:no-fate-but-what-we-bill · es · deepseek/deepseek-v4.1-flash ✓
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
| judge:readability | 91 | ✓ | |
| judge:technicalAccuracy | 96 | ✓ | |
| judge:coherence | 97 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 93 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 96 | ✓ | The sole selectable candidate faithfully preserves the argument, technical qualifications, pinned callbacks, tú address, |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Here 'consequential' means having significant consequences. Spanish 'consecuentes' usually means consistent or l |
### article:no-fate-but-what-we-bill · hi · deepseek/deepseek-v4.1-flash ✗
**Error**: translation article:no-fate-but-what-we-bill:hi:chunk-1 stopped because it hit maxOutputTokens=6000. The output may be truncated; raise the model max= value or reduce the translation chunk size before trusting this candidate. (partial stream id: translation-article-no-fate-but-what-we-bill-hi-chunk-1-deepseek-deepseek-v4.1-flash)
| Scorer | Score | Status |
| --- | --- | --- |
### article:no-fate-but-what-we-bill · hi · anthropic/claude-haiku-5.5 ✓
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
| judge:readability | 95 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 96 | ✓ | |
| judge:relevance | 96 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The candidate strictly follows all concept sheet terminology, address forms (आप throughout), frontmatter paths, componen |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · de · deepseek/deepseek-v4.1-flash ✓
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The selected candidate strictly follows all pinned adaptations, maintains precise concept-sheet terminology (including k |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Fix mixed casing/hyphenation in the English loan term 'audit logs'. |
### article:no-fate-but-what-we-bill · fr · deepseek/deepseek-v4.1-flash ✓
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The translation perfectly adheres to the concept sheet terminology, pinned adaptations, vouvoiement constraints, and MDX |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · it · deepseek/deepseek-v4.1-flash ✓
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly adheres to all constraints, including exact pin requirements ('Nessun destino, se non quello che  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · he · anthropic/claude-haiku-5.5 ✓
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
| judge:readability | 95 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 98 | ✓ | The translation candidate successfully preserves all structural elements, heading counts, and frontmatter, while adherin |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |