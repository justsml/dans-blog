# Translation Eval Run — 2026-11-15T21-34-38-441Z

**6 passed, 13 failed** | total cost $0.10800
Experiment: concept-sheet-staged-2026-11-15
Variant: stage4-targeted-no-thinking
Models: deepseek/deepseek-v4.1-flash, anthropic/claude-haiku-5.5
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-15T21-34-38-441Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | auto-tune-your-llm-judge | es | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-auto-tune-your-llm-judge-es-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | es | anthropic/claude-haiku-5.5 | ✓ | 98.5 | 98.8 | 100 | 98 | 96 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00596 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-es-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | hi | anthropic/claude-haiku-5.5 | ✗ | 94.2 | 98.5 | 100 | 98 | 98 | 96 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00780 | translation-article-auto-tune-your-llm-judge-hi-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | hi | anthropic/claude-haiku-5.5 | ✗ | 85.7 | 0.0✗ | — | — | — | — | — | — | — | — | — | — | $0.00702 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-hi-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | ja | anthropic/claude-haiku-5.5 | ✗ | 86.8 | 78.6 | 0✗ | 74 | 85 | 67✗ | 89 | 75✗ | 72 | 88 | 89 | 65✗ | $0.00662 | translation-article-auto-tune-your-llm-judge-ja-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ja | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.01082 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ja-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ja | anthropic/claude-haiku-5.5 | ✗ | 85.7 | 0.0✗ | — | — | — | — | — | — | — | — | — | — | $0.00618 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ja-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ru | deepseek/deepseek-v4.1-flash | ✗ | 90.9 | 89.5 | 0✗ | 88 | 82 | 95 | 100 | 75✗ | 82 | 97 | 89 | 83 | $0.01088 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ru-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ru | anthropic/claude-haiku-5.5 | ✓ | 97.5 | 96.1 | 100 | 96 | 94 | 96 | 100 | 75✗ | 95 | 95 | 98 | 95 | $0.00000 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ru-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | de | anthropic/claude-haiku-5.5 | ✗ | 94.4 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00697 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-de-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | it | anthropic/claude-haiku-5.5 | ✗ | 91.0 | 90.0 | 0✗ | 86 | 89 | 94 | 91 | 75✗ | 85 | 98 | 91 | 86 | $0.00656 | translation-article-auto-tune-your-llm-judge-it-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | ar | anthropic/claude-haiku-5.5 | ✗ | 94.3 | 98.6 | 100 | 98 | 96 | 99 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00742 | translation-article-auto-tune-your-llm-judge-ar-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ar | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ar-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ar | anthropic/claude-haiku-5.5 | ✗ | 82.1 | 77.3 | 0✗ | 72 | 68✗ | 88 | 78 | 75✗ | 73 | 91 | 77 | 71✗ | $0.00718 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ar-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | he | deepseek/deepseek-v4.1-flash | ✓ | 96.1 | 92.4 | 100 | 90 | 91 | 96 | 100 | 75✗ | 85 | 99 | 91 | 87 | $0.00000 | translation-article-into-the-breach-he-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | he | anthropic/claude-haiku-5.5 | ✗ | 82.9 | 76.6 | 0✗ | 76 | 65✗ | 78 | 86 | 100 | 70✗ | 92 | 81 | 65✗ | $0.00692 | translation-article-auto-tune-your-llm-judge-he-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | he | anthropic/claude-haiku-5.5 | ✗ | 80.5 | 70.3✗ | 0✗ | 61✗ | 71✗ | 77 | 62✗ | 100 | 66✗ | 88 | 73 | 64✗ | $0.00637 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-he-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | zh | anthropic/claude-haiku-5.5 | ✗ | 81.3 | 81.4 | 0✗ | 70✗ | 94 | 87 | 64✗ | 100 | 78 | 91 | 88 | 79 | $0.00596 | translation-article-auto-tune-your-llm-judge-zh-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | zh | anthropic/claude-haiku-5.5 | ✗ | 79.0 | 75.0 | 0✗ | 71✗ | 77 | 73 | 78 | 100 | 72 | 85 | 74 | 70✗ | $0.00536 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-zh-anthropic-claude-haiku-5.5-assembled |

## Score Details

### article:auto-tune-your-llm-judge · es · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 100 | ✓ | The candidate strictly adheres to all constraints, uses the correct tú register, applies all glossary terms accurately,  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · es · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=5, H4=0, H5=0, H6=0). |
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
| judge:overall | 99 | ✓ | The translation successfully preserves all MDX structure, frontmatter properties, asset path depth, and specialized term |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Direct address using 'Usted' awkwardly in the middle of a sentence; phrasing can be more natural while maintaini |
### article:auto-tune-your-llm-judge · hi · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1 |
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
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all terminology, concept sheet guidelines, and pinned adaptations (including exact terms  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Remove duplicated paragraph block present in the candidate text. |
### article:how-to-hire-an-ai-engineer-without-getting-burned · hi · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1; H3: English has 5, translation has 6 |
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
| judge:overall | 0 | ✗ medium | judge article:how-to-hire-an-ai-engineer-without-getting-burned:hi stopped because it hit maxOutputTokens=4000. The outp |
### article:auto-tune-your-llm-judge · ja · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 72 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 74 | ✓ | |
| judge:relevance | 88 | ✓ | |
| judge:translationQuality | 65 | ✗ low | |
| judge:mdxPreservation | 89 | ✓ | |
| judge:culturalAdaptation | 85 | ✓ | |
| judge:languagePurity | 67 | ✗ low | |
| judge:overall | 79 | ✓ | The sole selectable candidate retains heading and block counts, valid-looking MDX, correctly relative asset paths, and m |
| judge:blocking-suggestions | 0 | ✗ medium | high: Remove leaked translation-task narration and duplicated English source prose. The Japanese translation already fol |
| judge:medium-suggestions | 75 | ✗ low | medium: This reader-facing heading remains in English. Localization preserves the heading level and count. | medium: Tra |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ja · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=5, H4=0, H5=0, H6=0). |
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
| judge:overall | 100 | ✓ | The candidate strictly follows all concept sheet terminology, pinned adaptations, register guidelines, and MDX structura |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ja · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H2: English has 8, translation has 9; H3: English has 5, translation has 6 |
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
| judge:overall | 0 | ✗ medium | judge article:how-to-hire-an-ai-engineer-without-getting-burned:ja stopped because it hit maxOutputTokens=2000. The outp |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ru · deepseek/deepseek-v4.1-flash ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=5, H4=0, H5=0, H6=0). |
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
| judge:readability | 82 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 88 | ✓ | |
| judge:relevance | 97 | ✓ | |
| judge:translationQuality | 83 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 82 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 90 | ✓ | The only selectable candidate preserves the article's content, heading structure, tables, markup, links, and correctly l |
| judge:blocking-suggestions | 0 | ✗ medium | high: The binding terminology requires the complete rendering «оценка качества (evals)» for 'evaluation'; the parentheti |
| judge:medium-suggestions | 75 | ✗ low | medium: The adaptation guidance advises against literally disappointing a roadmap. Challenging the development plan pres |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ru · anthropic/claude-haiku-5.5 ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=5, H4=0, H5=0, H6=0). |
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
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The translation is exceptionally accurate, strictly adheres to all terminology and pinning rules, preserves all MDX stru |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Capitalize 'Demo' at the beginning of the sentence to match English capitalization and maintain consistent styli |
### article:how-to-hire-an-ai-engineer-without-getting-burned · de · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1 |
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
| judge:overall | 99 | ✓ | The candidate translation demonstrates exceptional adherence to the concept sheet and pinned adaptations. It correctly u |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Ensure inclusive phrasing for gender neutrality matching the candidate pronoun variation used elsewhere. |
### article:auto-tune-your-llm-judge · it · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 85 | ✓ | |
| judge:technicalAccuracy | 91 | ✓ | |
| judge:coherence | 86 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 86 | ✓ | |
| judge:mdxPreservation | 91 | ✓ | |
| judge:culturalAdaptation | 89 | ✓ | |
| judge:languagePurity | 94 | ✓ | |
| judge:overall | 90 | ✓ | The only selectable candidate is broadly faithful and retains the heading levels, structural counts, and correct locale- |
| judge:blocking-suggestions | 0 | ✗ medium | high: Fenced code content must remain untranslated under the preservation rule, including prompt examples. | high: Resto |
| judge:medium-suggestions | 75 | ✗ low | medium: This block repeats the section introduction immediately above it. It is an editorial duplication, not broken MDX |
### article:auto-tune-your-llm-judge · ar · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1 |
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
| judge:overall | 99 | ✓ | The candidate strictly follows all technical terminology, pronoun rules, heading counts, and frontmatter requirements. T |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Apply the pinned adaptation for checking takeaway food ('checking the order before the courier leaves') and fix  |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ar · deepseek/deepseek-v4.1-flash ✓
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 100 | ✓ | English and translation heading counts match by level (H1=0, H2=8, H3=5, H4=0, H5=0, H6=0). |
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
| judge:overall | 99 | ✓ | The candidate strictly follows all prompt constraints, concept-sheet terminology, pinned adaptations, and frontmatter pa |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Ensure exact alignment with pinned tag terminology where appropriate. |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ar · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H3: English has 5, translation has 6 |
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
| judge:readability | 73 | ✓ | |
| judge:technicalAccuracy | 77 | ✓ | |
| judge:coherence | 72 | ✓ | |
| judge:relevance | 91 | ✓ | |
| judge:translationQuality | 71 | ✗ low | |
| judge:mdxPreservation | 78 | ✓ | |
| judge:culturalAdaptation | 68 | ✗ low | |
| judge:languagePurity | 88 | ✓ | |
| judge:overall | 77 | ✓ | The only selectable candidate preserves most content, tables, assets, and markup, but needs correction before publicatio |
| judge:blocking-suggestions | 0 | ✗ medium | high: The opening leaves source prose untranslated and violates the exact terminology requirement for demo. | high: This |
| judge:medium-suggestions | 75 | ✗ low | medium: The pinned adaptation asks for inspecting the work's internals rather than a literal hood-opening metaphor. | me |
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
| judge:readability | 85 | ✓ | |
| judge:technicalAccuracy | 91 | ✓ | |
| judge:coherence | 90 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 87 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 91 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 92 | ✓ | The only selectable candidate preserves the headings, code, blockquote, images, links, and MDX structure, with correctly |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Credential rotation means replacing credentials, not literally turning them. The current wording obscures an inc |
### article:auto-tune-your-llm-judge · he · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1 |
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
| judge:readability | 70 | ✗ low | |
| judge:technicalAccuracy | 81 | ✓ | |
| judge:coherence | 76 | ✓ | |
| judge:relevance | 92 | ✓ | |
| judge:translationQuality | 65 | ✗ low | |
| judge:mdxPreservation | 86 | ✓ | |
| judge:culturalAdaptation | 65 | ✗ low | |
| judge:languagePurity | 78 | ✓ | |
| judge:overall | 77 | ✓ | The only selectable candidate retains most content, code, assets, and H2 structure, but needs substantial revision. The  |
| judge:blocking-suggestions | 0 | ✗ medium | high: The source has no H1. This added heading violates the required per-level heading counts. | high: Two complete sour |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · he · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1; H2: English has 8, translation has 10 |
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
| judge:readability | 66 | ✗ low | |
| judge:technicalAccuracy | 73 | ✓ | |
| judge:coherence | 61 | ✗ low | |
| judge:relevance | 88 | ✓ | |
| judge:translationQuality | 64 | ✗ low | |
| judge:mdxPreservation | 62 | ✗ low | |
| judge:culturalAdaptation | 71 | ✗ low | |
| judge:languagePurity | 77 | ✓ | |
| judge:overall | 70 | ✗ medium | Only one candidate is selectable. Much of the article is present, with correct relative asset paths and intact tables an |
| judge:blocking-suggestions | 0 | ✗ medium | high: The source has no body H1. Remove the added heading to preserve per-level heading counts; the localized frontmatte |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · zh · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| integrity:llm-instruction-leak | 0 | ✗ high | /auto-tune-your-llm-judge/zh/index.mdx appears to contain leaked LLM instructions or wrapper text matching /\b(?:translate|translation instructions|system prompt|user prompt)\b/i. |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1; H2: English has 8, translation has 9 |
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
| judge:readability | 78 | ✓ | |
| judge:technicalAccuracy | 88 | ✓ | |
| judge:coherence | 70 | ✗ low | |
| judge:relevance | 91 | ✓ | |
| judge:translationQuality | 79 | ✓ | |
| judge:mdxPreservation | 64 | ✗ low | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 87 | ✓ | |
| judge:overall | 81 | ✓ | The only selectable candidate has generally natural Chinese and preserves the main technical argument, code blocks, asse |
| judge:blocking-suggestions | 0 | ✗ medium | high: The English body has no H1. Remove the added body heading while retaining the localized frontmatter title. | high: |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · zh · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| integrity:llm-instruction-leak | 0 | ✗ high | /how-to-hire-an-ai-engineer-without-getting-burned/zh/index.mdx appears to contain leaked LLM instructions or wrapper text matching /\b(?:translate|translation instructions|system prompt|user prompt)\b/i. |
| heading-counts-by-level | 0 | ✗ high | H1: English has 0, translation has 1 |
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
| judge:readability | 72 | ✓ | |
| judge:technicalAccuracy | 74 | ✓ | |
| judge:coherence | 71 | ✗ low | |
| judge:relevance | 85 | ✓ | |
| judge:translationQuality | 70 | ✗ low | |
| judge:mdxPreservation | 78 | ✓ | |
| judge:culturalAdaptation | 77 | ✓ | |
| judge:languagePurity | 73 | ✓ | |
| judge:overall | 75 | ✓ | Only one candidate is selectable. Much of the Chinese is fluent, but it is not publication-ready: it contains explicit t |
| judge:blocking-suggestions | 0 | ✗ medium | high: The English body has no H1. Remove the added heading to preserve per-level heading counts; the localized frontmatt |
| judge:medium-suggestions | 100 | ✓ | |