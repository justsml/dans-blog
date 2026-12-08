# Translation Eval Run — 2026-11-15T16-34-22-855Z

**30 passed, 10 failed** | total cost $0.43561
Experiment: concept-sheet-staged-2026-11-15
Variant: stage2-concepts
Models: deepseek/deepseek-v4.1-flash, anthropic/claude-haiku-5.5
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-15T16-34-22-855Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | into-the-breach | es | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.01274 | translation-article-into-the-breach-es-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | es | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00649 | translation-article-into-the-breach-es-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | es | deepseek/deepseek-v4.1-flash | ✓ | 98.5 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01843 | translation-article-no-fate-but-what-we-bill-es-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | es | anthropic/claude-haiku-5.5 | ✗ | 92.3 | 0.0✗ | — | — | — | — | — | — | — | — | — | — | $0.01077 | translation-article-no-fate-but-what-we-bill-es-anthropic-claude-haiku-5.5 |
| article | into-the-breach | hi | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.4 | 100 | 98 | 96 | 99 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.01692 | translation-article-into-the-breach-hi-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | hi | anthropic/claude-haiku-5.5 | ✗ | 93.4 | 96.3 | 0✗ | 96 | 94 | 96 | 100 | 75✗ | 95 | 95 | 98 | 96 | $0.00473 | translation-article-into-the-breach-hi-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | hi | deepseek/deepseek-v4.1-flash | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-no-fate-but-what-we-bill-hi-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | hi | anthropic/claude-haiku-5.5 | ✓ | 97.0 | 95.0 | 100 | 95 | 90 | 95 | 100 | 75✗ | 95 | 95 | 95 | 95 | $0.00845 | translation-article-no-fate-but-what-we-bill-hi-anthropic-claude-haiku-5.5 |
| article | into-the-breach | ja | deepseek/deepseek-v4.1-flash | ✓ | 99.2 | 97.9 | 100 | 98 | 95 | 98 | 100 | 100 | 98 | 98 | 98 | 98 | $0.01086 | translation-article-into-the-breach-ja-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | ja | anthropic/claude-haiku-5.5 | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00345 | translation-article-into-the-breach-ja-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | ja | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.4 | 100 | 98 | 96 | 97 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01822 | translation-article-no-fate-but-what-we-bill-ja-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | ja | anthropic/claude-haiku-5.5 | ✗ | 94.3 | 96.6 | 0✗ | 96 | 95 | 98 | 100 | 100 | 95 | 95 | 98 | 96 | $0.00641 | translation-article-no-fate-but-what-we-bill-ja-anthropic-claude-haiku-5.5 |
| article | into-the-breach | ru | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.6 | 100 | 98 | 96 | 99 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00883 | translation-article-into-the-breach-ru-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | ru | anthropic/claude-haiku-5.5 | ✗ | 95.3 | 98.5 | 0✗ | 98 | 97 | 98 | 100 | 100 | 98 | 99 | 100 | 98 | $0.00601 | translation-article-into-the-breach-ru-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | ru | deepseek/deepseek-v4.1-flash | ✗ | 90.6 | 98.3 | 0✗ | 98 | 100 | 100 | 92 | 100 | 98 | 100 | 100 | 98 | $0.01644 | translation-article-no-fate-but-what-we-bill-ru-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | ru | anthropic/claude-haiku-5.5 | ✓ | 99.7 | 99.3 | 100 | 98 | 100 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00895 | translation-article-no-fate-but-what-we-bill-ru-anthropic-claude-haiku-5.5 |
| article | into-the-breach | de | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00863 | translation-article-into-the-breach-de-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | de | anthropic/claude-haiku-5.5 | ✗ | 95.2 | 98.4 | 0✗ | 98 | 95 | 100 | 100 | 100 | 98 | 98 | 100 | 98 | $0.00672 | translation-article-into-the-breach-de-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | de | deepseek/deepseek-v4.1-flash | ✓ | 98.6 | 99.1 | 100 | 98 | 100 | 99 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01551 | translation-article-no-fate-but-what-we-bill-de-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | de | anthropic/claude-haiku-5.5 | ✓ | 97.6 | 96.6 | 100 | 96 | 95 | 96 | 100 | 75✗ | 96 | 96 | 98 | 96 | $0.00694 | translation-article-no-fate-but-what-we-bill-de-anthropic-claude-haiku-5.5 |
| article | into-the-breach | fr | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 98 | 98 | 98 | $0.01623 | translation-article-into-the-breach-fr-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | fr | anthropic/claude-haiku-5.5 | ✓ | 99.5 | 98.8 | 100 | 98 | 96 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00679 | translation-article-into-the-breach-fr-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | fr | deepseek/deepseek-v4.1-flash | ✓ | 98.5 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.02390 | translation-article-no-fate-but-what-we-bill-fr-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | fr | anthropic/claude-haiku-5.5 | ✗ | 95.4 | 99.3 | 0✗ | 98 | 100 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00627 | translation-article-no-fate-but-what-we-bill-fr-anthropic-claude-haiku-5.5 |
| article | into-the-breach | it | deepseek/deepseek-v4.1-flash | ✗ | 95.2 | 98.4 | 0✗ | 98 | 96 | 99 | 100 | 100 | 98 | 98 | 100 | 98 | $0.01190 | translation-article-into-the-breach-it-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | it | anthropic/claude-haiku-5.5 | ✓ | 98.5 | 98.8 | 100 | 98 | 96 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00676 | translation-article-into-the-breach-it-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | it | deepseek/deepseek-v4.1-flash | ✓ | 99.5 | 98.6 | 100 | 98 | 95 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.02955 | translation-article-no-fate-but-what-we-bill-it-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | it | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.01121 | translation-article-no-fate-but-what-we-bill-it-anthropic-claude-haiku-5.5 |
| article | into-the-breach | ar | deepseek/deepseek-v4.1-flash | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.01134 | translation-article-into-the-breach-ar-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | ar | anthropic/claude-haiku-5.5 | ✓ | 99.5 | 98.8 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 98 | 100 | 98 | $0.00768 | translation-article-into-the-breach-ar-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | ar | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.01665 | translation-article-no-fate-but-what-we-bill-ar-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | ar | anthropic/claude-haiku-5.5 | ✓ | 98.3 | 95.6 | 100 | 95 | 95 | 95 | 100 | 100 | 95 | 95 | 95 | 95 | $0.00795 | translation-article-no-fate-but-what-we-bill-ar-anthropic-claude-haiku-5.5 |
| article | into-the-breach | he | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.3 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00985 | translation-article-into-the-breach-he-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | he | anthropic/claude-haiku-5.5 | ✓ | 98.1 | 95.0 | 100 | 95 | 95 | 95 | 95 | 100 | 95 | 95 | 95 | 95 | $0.00578 | translation-article-into-the-breach-he-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | he | deepseek/deepseek-v4.1-flash | ✓ | 98.7 | 96.8 | 100 | 96 | 95 | 98 | 100 | 100 | 95 | 96 | 98 | 96 | $0.01882 | translation-article-no-fate-but-what-we-bill-he-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | he | anthropic/claude-haiku-5.5 | ✗ | 85.7 | 96.3 | 100 | 96 | 94 | 96 | 100 | 75✗ | 95 | 95 | 98 | 96 | $0.00731 | translation-article-no-fate-but-what-we-bill-he-anthropic-claude-haiku-5.5 |
| article | into-the-breach | zh | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00807 | translation-article-into-the-breach-zh-deepseek-deepseek-v4.1-flash |
| article | into-the-breach | zh | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00423 | translation-article-into-the-breach-zh-anthropic-claude-haiku-5.5 |
| article | no-fate-but-what-we-bill | zh | deepseek/deepseek-v4.1-flash | ✓ | 99.5 | 98.8 | 100 | 98 | 96 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.01869 | translation-article-no-fate-but-what-we-bill-zh-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | zh | anthropic/claude-haiku-5.5 | ✓ | 99.5 | 98.6 | 100 | 98 | 95 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.01111 | translation-article-no-fate-but-what-we-bill-zh-anthropic-claude-haiku-5.5 |

## Score Details

### article:into-the-breach · es · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well executed. It follows every pinned adaptation precisely (including exact  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · es · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:overall | 99 | ✓ | The candidate provides a clean, accurate, and faithful translation that follows all formatting rules, heading counts, pi |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Fix translation of reconnaissance inventory to avoid confusion with inventing/making things up. |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all structural rules, YAML frontmatter constraints, asset path requirements, and required |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Translate code comment / percentage symbols to match Spanish locale conventions while keeping formula tokens int |
### article:no-fate-but-what-we-bill · es · anthropic/claude-haiku-5.5 ✗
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
| judge:overall | 0 | ✗ medium | Judge returned no parseable scores. |
### article:into-the-breach · hi · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 98 | ✓ | The candidate matches all structural, technical, and localized constraints exceptionally well. Heading counts, frontmatt |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Add quote marks around सावधान रहो to match the style of quoting spoken warnings and better reflect the pinned ad |
### article:into-the-breach · hi · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 95 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 96 | ✓ | |
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The candidate translation is exceptionally well-crafted, preserving MDX frontmatter, image paths, code blocks, and headi |
| judge:blocking-suggestions | 0 | ✗ medium | high: Aligns the heading more closely with the pinned adaptation requiring the everyday warning 'सावधान रहो' while keepi |
| judge:medium-suggestions | 75 | ✗ low | medium: Adheres to the pinned instruction to avoid a literal translation for 'window' in the context of reconnaissance a |
### article:no-fate-but-what-we-bill · hi · deepseek/deepseek-v4.1-flash ✗
**Error**: The operation timed out. (partial stream id: translation-article-no-fate-but-what-we-bill-hi-deepseek-deepseek-v4.1-flash)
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
| judge:technicalAccuracy | 95 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 90 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 95 | ✓ | The selected model produced a clean, high-quality Hindi translation that strictly preserves all frontmatter, image paths |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Improve natural gender agreement and phrasing for endurance in Hindi. |
### article:into-the-breach · ja · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly follows all pinned adaptations, maintains proper frontmatter and image paths relative to the loca |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · ja · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:overall | 99 | ✓ | The candidate strictly follows all structural and formatting requirements, implements every pinned adaptation precisely, |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · ja · deepseek/deepseek-v4.1-flash ✓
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
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 97 | ✓ | |
| judge:overall | 98 | ✓ | The translation is extremely accurate, adheres to all pinned adaptations, maintains exact structure and frontmatter form |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Avoid mixing English loanwords in Latin script into the Japanese prose where standard katakana is more natural a |
### article:no-fate-but-what-we-bill · ja · anthropic/claude-haiku-5.5 ✗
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
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 97 | ✓ | The translation is exceptionally faithful, preserves all MDX structural elements and imports correctly, handles the requ |
| judge:blocking-suggestions | 0 | ✗ medium | high: The final sentence attempts to echo the title adaptation ('運命は自分たちで作る。請求書も。'), but repeating the verbatim phrase t |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · ru · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation accurately and fluently captures Dan's direct technical voice in Russian, strictly adhering to |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Refine 'большая часть игры' to better match the requested casual idiom for 'a big part of what matters' while ma |
### article:into-the-breach · ru · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 97 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 99 | ✓ | The translation is exceptionally accurate, respects all structure, frontmatter, image paths, and pinned adaptations (inc |
| judge:blocking-suggestions | 0 | ✗ medium | high: Matches the pinned adaptation instruction for 'Be Careful Is Not a Boundary' while maintaining tone. |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · ru · deepseek/deepseek-v4.1-flash ✗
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
| mdx-syntax-parse | 0 | ✗ high | no-fate-but-what-we-bill/ru does not parse as MDX: Could not parse import/exports with acorn |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 92 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 98 | ✓ | The translation captures Dan's direct technical style and adheres precisely to all pinned cultural adaptations, terminol |
| judge:blocking-suggestions | 0 | ✗ medium | high: Remove duplicate and incorrect local-path SVG imports so only the correct ../-prefixed paths remain. |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · ru · anthropic/claude-haiku-5.5 ✓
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
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation is exceptionally high quality, strictly adhering to all pinned adaptations, frontmatter specif |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · de · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 99 | ✓ | The translation is exceptionally strong, accurately capturing Dan's direct technical tone, proper handling of cultural a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Capitalize 'Malware' as it is a noun in German. |
### article:into-the-breach · de · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 98 | ✓ | The candidate successfully adheres to all pinned adaptations, maintains exact structure and heading counts, correctly lo |
| judge:blocking-suggestions | 0 | ✗ medium | high: Add quotation marks to match the heading style used for quoted phrases in the rest of the document. |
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
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 99 | ✓ | The candidate delivers an exceptional German translation that strictly follows all pinned adaptations, maintains precise |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Fix German compound spelling for audit logs. |
### article:no-fate-but-what-we-bill · de · anthropic/claude-haiku-5.5 ✓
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
| judge:readability | 96 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 96 | ✓ | |
| judge:relevance | 96 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 97 | ✓ | The candidate translation is exceptionally well executed, cleanly preserving all MDX components, frontmatter structure,  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Translate the abbreviation 'per attempt' to German ('pro Versuch') for language purity. |
### article:into-the-breach · fr · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well-crafted, adhering strictly to all frontmatter, image path, heading struc |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Aligns the heading terminology more precisely with the recurring concept of a security boundary. |
### article:into-the-breach · fr · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The selected candidate strictly adheres to all structural requirements, frontmatter assets, heading counts, and pinned a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The translation is extremely high quality, closely follows all pinned cultural and stylistic adaptations, preserves exac |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Translate percentage labels inside the code block to match French formatting conventions. |
### article:no-fate-but-what-we-bill · fr · anthropic/claude-haiku-5.5 ✗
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
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate is exceptionally strong, perfectly hitting all MDX preservation constraints, frontmatter metadata, paths,  |
| judge:blocking-suggestions | 0 | ✗ medium | high: Translate the English 'per attempt' label inside the code block to French and use French decimal separators. |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · it · deepseek/deepseek-v4.1-flash ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly adheres to all pinned adaptations, maintains proper frontmatter pathing with ../, preserves all M |
| judge:blocking-suggestions | 0 | ✗ medium | high: Add quotation marks to match the quoted phrase style of the English source and surrounding text. |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · it · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all structural rules, preserves MDX frontmatter, headings, links, code blocks, and images |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Closer adherence to the prompt's instruction regarding 'That is a big part of the game' without over-translating |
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all structural constraints, maintains all image paths and imports correctly, adheres perf |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · it · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 100 | ✓ | The translation perfectly satisfies all structural constraints, maintains exact MDX heading levels and counts, adheres s |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · ar · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:overall | 99 | ✓ | The translation is exceptionally accurate, matches Dan's tone, follows all pinned adaptations precisely (including 'ثغرة |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · ar · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The selected candidate provides an exceptional Arabic translation that precisely follows all pinning constraints (such a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · ar · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well-executed, faithfully rendering Dan's direct technical style into natural |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · ar · anthropic/claude-haiku-5.5 ✓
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
| judge:technicalAccuracy | 95 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 96 | ✓ | The candidate successfully translates all technical and narrative prose into fluent, natural Arabic while strictly adher |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · he · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate translation is exceptionally well-executed, accurately capturing the technical terminology, markdown struc |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Grammar correction: נתיב is masculine, so it should be זהו נתיב or זוהי דרך, rather than זו עכשיו נתיב. | medium |
### article:into-the-breach · he · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 100 | ✓ | |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 95 | ✓ | |
| judge:technicalAccuracy | 95 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 95 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 95 | ✓ | The selected candidate is exceptionally well-translated, follows all pinned adaptations precisely (including 'שוב יסתער  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · he · deepseek/deepseek-v4.1-flash ✓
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 97 | ✓ | The candidate captures Dan's direct technical voice in natural Hebrew, adheres strictly to all MDX structures and frontm |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · he · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| integrity:html-mismatched-closing-tag | 0 | ✗ high | /no-fate-but-what-we-bill/he/index.mdx:109 closes </figcaption> while <figure> from line 107 is still open. |
| integrity:html-unmatched-closing-tag | 0 | ✗ high | /no-fate-but-what-we-bill/he/index.mdx:110 closes </figure> without a matching opening tag. |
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
| mdx-syntax-parse | 0 | ✗ high | no-fate-but-what-we-bill/he does not parse as MDX: Unexpected character `,` (U+002C) in attribute name, expected an attribute name character such as letters, digits, `$`, or `_`; `=` to initialize a value; whitespace before attributes; or the end of the tag |
| judge:readability | 95 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 96 | ✓ | |
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The translation is extremely high quality, accurately preserving all technical terms, code blocks, frontmatter paths, an |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Remove accidental duplication of the word 'otherwise' in Hebrew translation. |
### article:into-the-breach · zh · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:overall | 100 | ✓ | The candidate strictly follows all structural requirements, frontmatter rules, image path adjustments, heading counts, a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · zh · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=0, H4=0, H5=0, H6=0). |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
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
| judge:overall | 99 | ✓ | The candidate strictly follows all structural rules, YAML formatting requirements, frontmatter image paths, and pinned c |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: The translation is accurate and aligns with the pinned adaptation for the final Shakespeare callback. |
### article:no-fate-but-what-we-bill · zh · deepseek/deepseek-v4.1-flash ✓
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
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The translation is extremely faithful, perfectly preserves all MDX structure, headings, imports, and frontmatter asset p |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · zh · anthropic/claude-haiku-5.5 ✓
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The translation is extremely faithful to Dan's direct technical tone, adheres strictly to all pinned adaptations, preser |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |