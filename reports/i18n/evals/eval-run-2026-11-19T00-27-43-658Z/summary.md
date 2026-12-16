# Translation Eval Run — 2026-11-19T00-27-43-658Z

**13 passed, 7 failed** | total cost $0.02639
Experiment: flash-calibration-2026-11-18
Variant: stage1-baseline
Models: z-ai/glm-5.3-flash, tencent/hy4-flash
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-19T00-27-43-658Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | into-the-breach | es | z-ai/glm-5.3-flash | ✗ | 89.8 | 95.0 | 0✗ | 95 | 92 | 95 | 100 | 100 | 91 | 99 | 96 | 92 | $0.00175 | translation-article-into-the-breach-es-z-ai-glm-5.3-flash |
| article | into-the-breach | es | tencent/hy4-flash | ✓ | 96.8 | 94.4 | 100 | 95 | 94 | 91 | 100 | 75✗ | 91 | 99 | 94 | 91 | $0.00062 | translation-article-into-the-breach-es-tencent-hy4-flash |
| article | into-the-breach | hi | z-ai/glm-5.3-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00312 | translation-article-into-the-breach-hi-z-ai-glm-5.3-flash |
| article | into-the-breach | hi | tencent/hy4-flash | ✓ | 97.6 | 96.4 | 100 | 96 | 95 | 96 | 100 | 75✗ | 95 | 95 | 98 | 96 | $0.00078 | translation-article-into-the-breach-hi-tencent-hy4-flash |
| article | into-the-breach | ja | z-ai/glm-5.3-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00185 | translation-article-into-the-breach-ja-z-ai-glm-5.3-flash |
| article | into-the-breach | ja | tencent/hy4-flash | ✓ | 98.3 | 98.1 | 100 | 98 | 95 | 96 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00061 | translation-article-into-the-breach-ja-tencent-hy4-flash |
| article | into-the-breach | ru | z-ai/glm-5.3-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00175 | translation-article-into-the-breach-ru-z-ai-glm-5.3-flash |
| article | into-the-breach | ru | tencent/hy4-flash | ✓ | 98.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00062 | translation-article-into-the-breach-ru-tencent-hy4-flash |
| article | into-the-breach | de | z-ai/glm-5.3-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 98 | 97 | 100 | 75✗ | 98 | 99 | 100 | 98 | $0.00172 | translation-article-into-the-breach-de-z-ai-glm-5.3-flash |
| article | into-the-breach | de | tencent/hy4-flash | ✓ | 97.4 | 95.8 | 100 | 96 | 95 | 95 | 95 | 75✗ | 95 | 96 | 98 | 96 | $0.00060 | translation-article-into-the-breach-de-tencent-hy4-flash |
| article | into-the-breach | fr | z-ai/glm-5.3-flash | ✗ | 89.0 | 93.0 | 0✗ | 94 | 89 | 89 | 100 | 100 | 91 | 98 | 94 | 89 | $0.00175 | translation-article-into-the-breach-fr-z-ai-glm-5.3-flash |
| article | into-the-breach | fr | tencent/hy4-flash | ✗ | 92.9 | 95.0 | 0✗ | 95 | 93 | 95 | 100 | 75✗ | 91 | 98 | 96 | 92 | $0.00063 | translation-article-into-the-breach-fr-tencent-hy4-flash |
| article | into-the-breach | it | z-ai/glm-5.3-flash | ✗ | 91.7 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00162 | translation-article-into-the-breach-it-z-ai-glm-5.3-flash |
| article | into-the-breach | it | tencent/hy4-flash | ✓ | 98.3 | 98.1 | 100 | 98 | 95 | 98 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00061 | translation-article-into-the-breach-it-tencent-hy4-flash |
| article | into-the-breach | ar | z-ai/glm-5.3-flash | ✓ | 98.3 | 98.3 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00199 | translation-article-into-the-breach-ar-z-ai-glm-5.3-flash |
| article | into-the-breach | ar | tencent/hy4-flash | ✓ | 98.3 | 98.3 | 100 | 98 | 98 | 98 | 99 | 75✗ | 98 | 98 | 99 | 98 | $0.00066 | translation-article-into-the-breach-ar-tencent-hy4-flash |
| article | into-the-breach | he | z-ai/glm-5.3-flash | ✗ | 90.0 | 87.3 | 0✗ | 82 | 85 | 94 | 100 | 75✗ | 76 | 97 | 86 | 78 | $0.00293 | translation-article-into-the-breach-he-z-ai-glm-5.3-flash |
| article | into-the-breach | he | tencent/hy4-flash | ✗ | 89.4 | 85.8 | 0✗ | 81 | 82 | 91 | 99 | 75✗ | 76 | 96 | 85 | 76 | $0.00072 | translation-article-into-the-breach-he-tencent-hy4-flash |
| article | into-the-breach | zh | z-ai/glm-5.3-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00154 | translation-article-into-the-breach-zh-z-ai-glm-5.3-flash |
| article | into-the-breach | zh | tencent/hy4-flash | ✗ | 91.2 | 90.5 | 0✗ | 92 | 92 | 82 | 100 | 75✗ | 86 | 98 | 89 | 85 | $0.00050 | translation-article-into-the-breach-zh-tencent-hy4-flash |

## Score Details

### article:into-the-breach · es · z-ai/glm-5.3-flash ✗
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
| title-translated | 0 | ✗ medium | Frontmatter title is still the English source title. |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 91 | ✓ | |
| judge:technicalAccuracy | 96 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 92 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 92 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 95 | ✓ | The sole selectable candidate preserves the complete article, heading counts, code, links, and MDX structure, with consi |
| judge:blocking-suggestions | 0 | ✗ medium | high: The reader-facing title remains untranslated and omits the required brecha motif. Localizing it also restores the  |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · es · tencent/hy4-flash ✓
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
| judge:readability | 91 | ✓ | |
| judge:technicalAccuracy | 94 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 91 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 91 | ✓ | |
| judge:overall | 94 | ✓ | The sole candidate preserves the article, heading counts, code, markup, and locale-relative assets. Its main metaphors a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: The formal imperative switches to usted within a passage that otherwise uses tú. The binding address requirement |
### article:into-the-breach · hi · z-ai/glm-5.3-flash ✓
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
| judge:overall | 100 | ✓ | The translation candidate accurately preserves all structural elements, code blocks, images, links, and frontmatter, whi |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · hi · tencent/hy4-flash ✓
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
| judge:overall | 96 | ✓ | The translation adheres closely to the Dan's direct engineering voice and uses the specified concept sheet terminology a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: The term minimumReleaseAge should be kept in English as specified in the binding terminology sheet. |
### article:into-the-breach · ja · z-ai/glm-5.3-flash ✓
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
| judge:overall | 100 | ✓ | The candidate strictly follows all prompt instructions, pinned adaptations, and formatting constraints. It maintains pro |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · ja · tencent/hy4-flash ✓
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
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly follows all pinned adaptations, maintains the requested polite and neutral-formal register (です/ます |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Avoid mixing English nouns directly into translated image alt text for cleaner language purity. | medium: Transl |
### article:into-the-breach · ru · z-ai/glm-5.3-flash ✓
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
| judge:overall | 100 | ✓ | The translation is extremely accurate, fully adheres to the concept sheet (informal 'ты' address throughout, precise ter |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · ru · tencent/hy4-flash ✓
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
| judge:overall | 99 | ✓ | The translation successfully captures Dan's direct, pragmatic tone, adheres strictly to the informal second-person singu |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Aligns better with the pinned 'boring limits' concept and matches the concise heading tone of the English origin |
### article:into-the-breach · de · z-ai/glm-5.3-flash ✓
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
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 97 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well-crafted, adhering closely to Dan's direct conversational tone, the infor |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Capitalize plural noun token in German context. | medium: Capitalize plural noun token in German context. | medi |
### article:into-the-breach · de · tencent/hy4-flash ✓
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
| judge:relevance | 96 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 95 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 96 | ✓ | The translation is of high quality, adheres closely to the informal du-form and required terminology, correctly preserve |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Capitalize tokens in compound German terms according to German spelling rules. | medium: Capitalize tokens in Ge |
### article:into-the-breach · fr · z-ai/glm-5.3-flash ✗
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
| title-translated | 0 | ✗ medium | Frontmatter title is still the English source title. |
| no-wrapper-text | 100 | ✓ | |
| mdx-syntax-parse | 100 | ✓ | |
| judge:readability | 91 | ✓ | |
| judge:technicalAccuracy | 94 | ✓ | |
| judge:coherence | 94 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 89 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 89 | ✓ | |
| judge:languagePurity | 89 | ✓ | |
| judge:overall | 93 | ✓ | The only selectable candidate is largely faithful, conversational, and consistently uses tu. Code, quantities, URLs, hea |
| judge:blocking-suggestions | 0 | ✗ medium | high: The reader-facing title remains untranslated and fails the binding adaptation requiring the brèche image, which al |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · fr · tencent/hy4-flash ✗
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
| judge:readability | 91 | ✓ | |
| judge:technicalAccuracy | 96 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 92 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 93 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 95 | ✓ | The sole candidate preserves the article's structure, code, assets, technical advice, and conversational tu address well |
| judge:blocking-suggestions | 0 | ✗ medium | high: The binding adaptation overrides the glossary heading and explicitly requires “Fais attention” in both the heading |
| judge:medium-suggestions | 75 | ✗ low | medium: This illustrative attack message is reader-facing prose, not a code block. Translate it while preserving the blo |
### article:into-the-breach · it · z-ai/glm-5.3-flash ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H2: English has 8, translation has 7 |
| frontmatter-preserved | 100 | ✓ | |
| frontmatter-omitted:date | 100 | ✓ | |
| frontmatter-omitted:draft | 100 | ✓ | |
| frontmatter-omitted:popularity | 100 | ✓ | |
| frontmatter-preserve:category | 100 | ✓ | |
| frontmatter-preserve:subCategory | 100 | ✓ | |
| frontmatter-preserve:tags | 100 | ✓ | |
| frontmatter-preserve:related | 100 | ✓ | |
| frontmatter-preserve:modified | 100 | ✓ | |
| title-translated | 0 | ✗ medium | Frontmatter title is still the English source title. |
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
| judge:overall | 100 | ✓ | The candidate matches all English headings, structure, code blocks, and frontmatter. It strictly adheres to the binding  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · it · tencent/hy4-flash ✓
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
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The translation is exceptionally strong, strictly adhering to the requested informal 2nd-person singular address ('tu',  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Fix minor grammatical redundancy ('Tu ti servono' -> 'Ti servono') while strictly preserving the 2nd-person sing |
### article:into-the-breach · ar · z-ai/glm-5.3-flash ✓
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
| judge:overall | 98 | ✓ | The candidate translation accurately implements Dan's direct, personal second-person singular tone ('أنت'), strictly fol |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Translate mount points naturally rather than literal 'roasting/toasting' for Docker volume mounts in the infogra |
### article:into-the-breach · ar · tencent/hy4-flash ✓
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
| judge:technicalAccuracy | 99 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 99 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The translation is exceptionally accurate, respects all terminology and concept-sheet rules, adheres strictly to the sin |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Minor stylistic polish for smoother Arabic flow |
### article:into-the-breach · he · z-ai/glm-5.3-flash ✗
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
| judge:readability | 76 | ✓ | |
| judge:technicalAccuracy | 86 | ✓ | |
| judge:coherence | 82 | ✓ | |
| judge:relevance | 97 | ✓ | |
| judge:translationQuality | 78 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 85 | ✓ | |
| judge:languagePurity | 94 | ✓ | |
| judge:overall | 87 | ✓ | The sole selectable candidate preserves heading levels, all three code blocks, URLs, markup, and correctly parent-relati |
| judge:blocking-suggestions | 0 | ✗ medium | high: The source refers to stolen credentials obtained through infostealers, not credentials belonging to an infostealer |
| judge:medium-suggestions | 75 | ✗ low | medium: The source says this is now an attack path, not that the attack is legitimate or authorized. | medium: The sourc |
### article:into-the-breach · he · tencent/hy4-flash ✗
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
| judge:readability | 76 | ✓ | |
| judge:technicalAccuracy | 85 | ✓ | |
| judge:coherence | 81 | ✓ | |
| judge:relevance | 96 | ✓ | |
| judge:translationQuality | 76 | ✓ | |
| judge:mdxPreservation | 99 | ✓ | |
| judge:culturalAdaptation | 82 | ✓ | |
| judge:languagePurity | 91 | ✓ | |
| judge:overall | 86 | ✓ | The sole selectable candidate preserves the MDX structure, code, asset depth, and most terminology and cultural callback |
| judge:blocking-suggestions | 0 | ✗ medium | high: These are malware campaigns, not advertising campaigns. The current wording materially misidentifies the reported  |
| judge:medium-suggestions | 75 | ✗ low | medium: The infographic addresses the reader in the plural, contrary to the binding singular address requirement. | medi |
### article:into-the-breach · zh · z-ai/glm-5.3-flash ✓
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
| judge:overall | 100 | ✓ | The candidate strictly follows all formatting guidelines, preserves MDX structure and asset paths, adheres to the bindin |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:into-the-breach · zh · tencent/hy4-flash ✗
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
| judge:readability | 86 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 92 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 85 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 92 | ✓ | |
| judge:languagePurity | 82 | ✓ | |
| judge:overall | 91 | ✓ | The sole candidate preserves heading levels, code, assets, and MDX structure, and handles most pinned metaphors and humo |
| judge:blocking-suggestions | 0 | ✗ medium | high: The current wording suggests credentials belonging to malware rather than credentials stolen by it. The binding te |
| judge:medium-suggestions | 75 | ✗ low | medium: The image description contains an untranslated English phrase. Translate it into Chinese rather than replacing t |