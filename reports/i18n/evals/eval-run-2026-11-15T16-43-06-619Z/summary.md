# Translation Eval Run — 2026-11-15T16-43-06-619Z

**33 passed, 7 failed** | total cost $0.00000
Experiment: concept-sheet-staged-2026-11-15
Variant: stage2-adjudicated
Models: deepseek/deepseek-v4.1-flash, anthropic/claude-haiku-5.5
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-15T16-43-06-619Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | into-the-breach | es | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-es-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | es | anthropic/claude-haiku-5.5 | ✓ | 98.4 | 98.5 | 100 | 98 | 98 | 98 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00000 | translation-article-into-the-breach-es-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | es | deepseek/deepseek-v4.1-flash | ✗ | 91.5 | 92.1 | 0✗ | 95 | 95 | 97 | 78 | 75✗ | 88 | 99 | 94 | 91 | $0.00000 | translation-article-no-fate-but-what-we-bill-es-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | es | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 99.3 | 100 | 98 | 100 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-es-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | hi | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.3 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00000 | translation-article-into-the-breach-hi-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | hi | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 96.4 | 100 | 96 | 95 | 96 | 100 | 100 | 95 | 95 | 98 | 96 | $0.00000 | translation-article-into-the-breach-hi-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | hi | deepseek/deepseek-v4.1-flash | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-no-fate-but-what-we-bill-hi-frontmatter-title-deepseek-deepseek-v4.1-flash |
| article | no-fate-but-what-we-bill | hi | anthropic/claude-haiku-5.5 | ✗ | 88.2 | 81.0 | 0✗ | 82 | 65✗ | 91 | 78 | 100 | 78 | 94 | 83 | 77 | $0.00000 | translation-article-no-fate-but-what-we-bill-hi-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | ja | deepseek/deepseek-v4.1-flash | ✓ | 99.5 | 98.6 | 100 | 98 | 95 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-ja-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | ja | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ja-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | ja | deepseek/deepseek-v4.1-flash | ✓ | 99.3 | 98.3 | 100 | 98 | 98 | 98 | 100 | 100 | 98 | 98 | 98 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-ja-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | ja | anthropic/claude-haiku-5.5 | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-ja-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | ru | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.4 | 100 | 98 | 95 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-ru-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | ru | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ru-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | ru | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-ru-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | ru | anthropic/claude-haiku-5.5 | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-ru-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | de | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-de-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | de | anthropic/claude-haiku-5.5 | ✓ | 98.4 | 98.6 | 100 | 98 | 96 | 99 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-de-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | de | deepseek/deepseek-v4.1-flash | ✗ | 90.5 | 89.5 | 0✗ | 91 | 89 | 96 | 76 | 75✗ | 86 | 98 | 92 | 88 | $0.00000 | translation-article-no-fate-but-what-we-bill-de-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | de | anthropic/claude-haiku-5.5 | ✓ | 99.3 | 98.3 | 100 | 98 | 98 | 98 | 100 | 100 | 98 | 98 | 98 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-de-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | fr | deepseek/deepseek-v4.1-flash | ✓ | 96.6 | 93.6 | 100 | 94 | 93 | 98 | 94 | 75✗ | 89 | 98 | 93 | 90 | $0.00000 | translation-article-into-the-breach-fr-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | fr | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-fr-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | fr | deepseek/deepseek-v4.1-flash | ✗ | 91.0 | 91.0 | 0✗ | 94 | 94 | 96 | 78 | 75✗ | 86 | 98 | 94 | 88 | $0.00000 | translation-article-no-fate-but-what-we-bill-fr-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | fr | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 99.3 | 100 | 98 | 100 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-fr-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | it | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-it-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | it | anthropic/claude-haiku-5.5 | ✓ | 98.4 | 98.6 | 100 | 98 | 95 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-it-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | it | deepseek/deepseek-v4.1-flash | ✗ | 89.9 | 88.0 | 0✗ | 92 | 90 | 91 | 75 | 75✗ | 83 | 98 | 90 | 85 | $0.00000 | translation-article-no-fate-but-what-we-bill-it-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | it | anthropic/claude-haiku-5.5 | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-it-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | ar | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ar-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | ar | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ar-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | ar | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-ar-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | ar | anthropic/claude-haiku-5.5 | ✓ | 99.2 | 98.0 | 100 | 98 | 96 | 98 | 100 | 100 | 98 | 98 | 98 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-ar-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | he | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-he-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | he | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-he-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | he | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-he-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | he | anthropic/claude-haiku-5.5 | ✗ | 89.7 | 84.9 | 0✗ | 86 | 86 | 96 | 76 | 100 | 78 | 97 | 80 | 80 | $0.00000 | translation-article-no-fate-but-what-we-bill-he-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | zh | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-zh-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | zh | anthropic/claude-haiku-5.5 | ✓ | 98.4 | 98.6 | 100 | 98 | 95 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-zh-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | zh | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-zh-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | zh | anthropic/claude-haiku-5.5 | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-zh-anthropic-claude-haiku-5.5-assembled |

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
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well-crafted, adhering strictly to the required second-person singular 'tú' f |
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
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all concept sheet terminology, tone, and register (including tú address and exact require |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Correct translation for inventorying / reconnaissance rather than inventing. |
### article:no-fate-but-what-we-bill · es · deepseek/deepseek-v4.1-flash ✗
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
| judge:readability | 88 | ✓ | |
| judge:technicalAccuracy | 94 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 91 | ✓ | |
| judge:mdxPreservation | 78 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 97 | ✓ | |
| judge:overall | 92 | ✓ | The only selectable candidate is complete, generally faithful, and preserves heading counts, figures, and code. It handl |
| judge:blocking-suggestions | 0 | ✗ medium | high: All four inherited asset imports must resolve from the locale directory, one level deeper than the English source. |
| judge:medium-suggestions | 75 | ✗ low | medium: Restore the source publication date and explicit draft status, which were omitted from the translated frontmatte |
### article:no-fate-but-what-we-bill · es · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 99 | ✓ | The candidate demonstrates exceptional adherence to the binding concept sheet, tone guidelines, and pinned adaptations.  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Toy probabilities translates better as probabilidades teóricas or simuladas rather than literal juguete. | mediu |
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
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly follows all concept sheet terminology, pinned adaptations, formal-respectful aap-form address, fr |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Per concept sheet terminology, minimumReleaseAge setting name should be kept in English. |
### article:into-the-breach · hi · anthropic/claude-haiku-5.5 ✓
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The candidate strictly follows all concept sheet terminology, respects MDX structure and frontmatter paths, uses the req |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · hi · deepseek/deepseek-v4.1-flash ✗
**Error**: translation article:no-fate-but-what-we-bill:hi:frontmatter-title stopped because it hit maxOutputTokens=500. The output may be truncated; raise the model max= value or reduce the translation chunk size before trusting this candidate. (partial stream id: translation-article-no-fate-but-what-we-bill-hi-frontmatter-title-deepseek-deepseek-v4.1-flash)
| Scorer | Score | Status |
| --- | --- | --- |
### article:no-fate-but-what-we-bill · hi · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 78 | ✓ | |
| judge:technicalAccuracy | 83 | ✓ | |
| judge:coherence | 82 | ✓ | |
| judge:relevance | 94 | ✓ | |
| judge:translationQuality | 77 | ✓ | |
| judge:mdxPreservation | 78 | ✓ | |
| judge:culturalAdaptation | 65 | ✗ low | |
| judge:languagePurity | 91 | ✓ | |
| judge:overall | 81 | ✓ | This is the only selectable candidate. It preserves heading levels, figures, and the code block, and most technical cave |
| judge:blocking-suggestions | 0 | ✗ medium | high: All four local asset imports must resolve from the deeper locale directory. The existing frontmatter asset paths a |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation is exceptionally high quality, strictly adhering to all frontmatter and Markdown structure req |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate strictly follows all pinned adaptations, maintains proper polite です/ます register, correctly preserves all M |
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
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate fully satisfies all MDX structural requirements, heading counts, terminology rules, and pinned cultural ad |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · ja · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 99 | ✓ | The candidate translation is exceptionally high quality, strictly adhering to all concept sheet guidelines, terminology  |
| judge:blocking-suggestions | 100 | ✓ | |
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The translation is exceptionally well-executed, adhering strictly to the second-person singular informal address ('ты'), |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Aligns slightly better with the martial verb of rushing into the breach required by the concept sheet. |
### article:into-the-breach · ru · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 100 | ✓ | The candidate perfectly adheres to all prompt instructions, frontmatter path requirements, heading counts, terminology,  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · ru · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The candidate perfectly adheres to all binding concept sheet terms, pinned adaptations, second-person plural address for |
| judge:blocking-suggestions | 100 | ✓ | |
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
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all concept sheet terminology and pinned adaptations, preserves all MDX imports and front |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate strictly follows all concept-sheet terms, pinned adaptations, MDX structure, and frontmatter path rules. T |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · de · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well-executed, adhering strictly to the informal 'du' address register, conce |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Add quotation marks around the quoted heading to match the English title style and improve readability. |
### article:no-fate-but-what-we-bill · de · deepseek/deepseek-v4.1-flash ✗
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
| judge:readability | 86 | ✓ | |
| judge:technicalAccuracy | 92 | ✓ | |
| judge:coherence | 91 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 88 | ✓ | |
| judge:mdxPreservation | 76 | ✓ | |
| judge:culturalAdaptation | 89 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 90 | ✓ | The only selectable candidate preserves the article's argument, numerical examples, code, heading counts, and most termi |
| judge:blocking-suggestions | 0 | ✗ medium | high: All four inherited SVG imports must resolve from the deeper locale directory. The current paths point inside the l |
| judge:medium-suggestions | 75 | ✗ low | medium: Restore the source publication date and explicit draft status, which were omitted from the translated frontmatte |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly follows all concept sheet rules, pinned adaptations, heading counts, asset paths, and technical t |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:readability | 89 | ✓ | |
| judge:technicalAccuracy | 93 | ✓ | |
| judge:coherence | 94 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 90 | ✓ | |
| judge:mdxPreservation | 94 | ✓ | |
| judge:culturalAdaptation | 93 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 94 | ✓ | The only selectable candidate is broadly faithful, consistently uses tu, and preserves heading counts, code, links, imag |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Restore the source publication date and popularity metadata, which were omitted rather than translated. | medium |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate strictly follows all concept-sheet terminology, register ('tu'), pinned adaptations, exact title/heading m |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · fr · deepseek/deepseek-v4.1-flash ✗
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
| judge:readability | 86 | ✓ | |
| judge:technicalAccuracy | 94 | ✓ | |
| judge:coherence | 94 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 88 | ✓ | |
| judge:mdxPreservation | 78 | ✓ | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 91 | ✓ | The sole candidate preserves the article’s argument, technical qualifications, code, heading counts, and pinned cultural |
| judge:blocking-suggestions | 0 | ✗ medium | high: All four inherited asset imports must resolve from the deeper locale directory. The current paths point inside the |
| judge:medium-suggestions | 75 | ✗ low | medium: Restore the source publication date and explicit draft status, which were omitted from the translated frontmatte |
### article:no-fate-but-what-we-bill · fr · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 99 | ✓ | The candidate strictly follows all formatting rules, term definitions, heading counts, and pinned cultural adaptations.  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Capitalize the first word of the quoted phrase to match standard punctuation and ensure consistency with other o |
### article:into-the-breach · it · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The candidate strictly follows all concept sheet terminology, tone guidelines, register (informal 2nd person singular tu |
| judge:blocking-suggestions | 100 | ✓ | |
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate follows all concept sheet constraints, target vocabulary terms, informal 2nd-person singular address ('tu' |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Add quotation marks to match the English title style and subsequent sentence for the 'Be Careful Is Not a Bounda |
### article:no-fate-but-what-we-bill · it · deepseek/deepseek-v4.1-flash ✗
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
| judge:readability | 83 | ✓ | |
| judge:technicalAccuracy | 90 | ✓ | |
| judge:coherence | 92 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 85 | ✓ | |
| judge:mdxPreservation | 75 | ✓ | |
| judge:culturalAdaptation | 90 | ✓ | |
| judge:languagePurity | 91 | ✓ | |
| judge:overall | 88 | ✓ | The only selectable candidate preserves the article's substance, heading and figure counts, code, informal address, and  |
| judge:blocking-suggestions | 0 | ✗ medium | high: The locale file is one directory deeper than the English source. All four inherited SVG imports must resolve from  |
| judge:medium-suggestions | 75 | ✗ low | medium: The source describes a doubling interval of approximately seven months, not a seven-month increase in task durat |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate commit faithfully implements all concept sheet terminology, respects all pinned adaptations (including exa |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate fully adheres to all concept sheet constraints, terminology rules, pinned adaptations, and frontmatter/MDX |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate flawlessly adheres to all instructions, concept-sheet terminology, pinned adaptations, and formatting requ |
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
| judge:overall | 100 | ✓ | The translation candidate impeccably follows the article concept sheet, preserves all MDX structure, heading levels, ima |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate flawlessly preserves all MDX structure, frontmatter properties, SVG imports, and relative image asset path |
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
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well-crafted, adhering strictly to Dan's direct second-person masculine singu |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Grammatical gender agreement: 'נתיב' is masculine, so it should be 'זהו' rather than 'זו'. | medium: Present ten |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well-crafted, adhering strictly to all conceptual guidelines, pinned adaptati |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate strictly follows all concept-sheet terminology, pinned adaptations, second-person masculine singular imper |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:no-fate-but-what-we-bill · he · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 78 | ✓ | |
| judge:technicalAccuracy | 80 | ✓ | |
| judge:coherence | 86 | ✓ | |
| judge:relevance | 97 | ✓ | |
| judge:translationQuality | 80 | ✓ | |
| judge:mdxPreservation | 76 | ✓ | |
| judge:culturalAdaptation | 86 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 85 | ✓ | The only selectable candidate preserves the article's overall content, heading counts, figures, and exact code block, bu |
| judge:blocking-suggestions | 0 | ✗ medium | high: All four inherited SVG imports must resolve from the deeper locale directory. The frontmatter image paths are alre |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:overall | 100 | ✓ | The candidate perfectly adheres to all prompt instructions, concept sheet terminology, and pinned cultural adaptations.  |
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly adheres to all concept sheet rules, register requirements, exact terminology, and pinned cultural |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Ensure exact alignment with pinned adaptation for the closing callback (the candidate is good here, keeping it v |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well-crafted, adhering strictly to all concept sheet terminology, pinned adap |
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
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The translation candidate strictly adheres to the requested concept sheet and pinned adaptations, maintaining Dan's dire |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |