# Translation Eval Run — 2026-11-15T21-29-43-164Z

**61 passed, 19 failed** | total cost $0.31912
Experiment: concept-sheet-staged-2026-11-15
Variant: stage4-approved-resume
Models: deepseek/deepseek-v4.1-flash, anthropic/claude-haiku-5.5
Judge: google/gemini-3.5-flash-lite
Prompt profiles: enabled


Run log: reports/i18n/evals/eval-run-2026-11-15T21-29-43-164Z/run.jsonl

## Results

| Kind | Slug | Locale | Model | Pass | Overall | Judge | blocking-suggestions | coherence | culturalAdaptation | languagePurity | mdxPreservation | medium-suggestions | readability | relevance | technicalAccuracy | translationQuality | Cost | Stream Id |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| article | into-the-breach | es | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-es-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | es | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-es-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | es | deepseek/deepseek-v4.1-flash | ✓ | 97.2 | 95.5 | 100 | 95 | 96 | 98 | 100 | 75✗ | 89 | 100 | 95 | 91 | $0.00000 | translation-article-no-fate-but-what-we-bill-es-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | es | anthropic/claude-haiku-5.5 | ✓ | 97.3 | 96.0 | 100 | 96 | 94 | 99 | 100 | 75✗ | 92 | 100 | 94 | 93 | $0.00000 | translation-article-no-fate-but-what-we-bill-es-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | es | deepseek/deepseek-v4.1-flash | ✓ | 98.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01115 | translation-article-auto-tune-your-llm-judge-es-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | es | anthropic/claude-haiku-5.5 | ✗ | 94.4 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00651 | translation-article-auto-tune-your-llm-judge-es-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | es | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00833 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-es-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | es | anthropic/claude-haiku-5.5 | ✗ | 89.3 | 85.4 | 0✗ | 83 | 82 | 90 | 80 | 75✗ | 85 | 94 | 89 | 80 | $0.00697 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-es-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | hi | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 98 | 97 | 100 | 75✗ | 98 | 99 | 100 | 98 | $0.00000 | translation-article-into-the-breach-hi-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | hi | anthropic/claude-haiku-5.5 | ✓ | 98.6 | 96.4 | 100 | 96 | 95 | 96 | 100 | 100 | 95 | 96 | 98 | 95 | $0.00000 | translation-article-into-the-breach-hi-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | hi | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.4 | 100 | 98 | 96 | 97 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-hi-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | hi | anthropic/claude-haiku-5.5 | ✓ | 97.5 | 96.4 | 100 | 96 | 95 | 96 | 100 | 75✗ | 95 | 95 | 98 | 96 | $0.00000 | translation-article-no-fate-but-what-we-bill-hi-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | hi | deepseek/deepseek-v4.1-flash | ✓ | 99.3 | 98.0 | 100 | 98 | 98 | 96 | 100 | 100 | 98 | 98 | 98 | 98 | $0.01511 | translation-article-auto-tune-your-llm-judge-hi-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | hi | anthropic/claude-haiku-5.5 | ✗ | 92.9 | 0.0✗ | — | — | — | — | — | — | — | — | — | — | $0.00827 | translation-article-auto-tune-your-llm-judge-hi-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | hi | deepseek/deepseek-v4.1-flash | ✓ | 97.6 | 96.3 | 100 | 96 | 95 | 96 | 100 | 75✗ | 95 | 95 | 98 | 95 | $0.01145 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-hi-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | hi | anthropic/claude-haiku-5.5 | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-hi-chunk-4-anthropic-claude-haiku-5.5 |
| article | into-the-breach | ja | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ja-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | ja | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ja-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | ja | deepseek/deepseek-v4.1-flash | ✓ | 99.5 | 98.8 | 100 | 98 | 96 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-ja-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | ja | anthropic/claude-haiku-5.5 | ✓ | 98.2 | 98.3 | 100 | 98 | 98 | 98 | 100 | 75✗ | 98 | 98 | 98 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-ja-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | ja | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 98 | 96 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01075 | translation-article-auto-tune-your-llm-judge-ja-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | ja | anthropic/claude-haiku-5.5 | ✗ | 82.3 | 73.0 | 0✗ | 65✗ | 79 | 62✗ | 78 | 100 | 62✗ | 94 | 84 | 60✗ | $0.00898 | translation-article-auto-tune-your-llm-judge-ja-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ja | deepseek/deepseek-v4.1-flash | ✗ | 91.5 | 91.1 | 0✗ | 90 | 86 | 94 | 100 | 75✗ | 85 | 98 | 90 | 86 | $0.00982 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ja-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ja | anthropic/claude-haiku-5.5 | ✗ | 87.8 | 81.4 | 0✗ | 78 | 86 | 78 | 82 | 75✗ | 77 | 94 | 81 | 75 | $0.00917 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ja-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | ru | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ru-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | ru | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-ru-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | ru | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-ru-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | ru | anthropic/claude-haiku-5.5 | ✓ | 99.4 | 98.5 | 100 | 98 | 96 | 100 | 100 | 100 | 98 | 98 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-ru-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | ru | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.01017 | translation-article-auto-tune-your-llm-judge-ru-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | ru | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00600 | translation-article-auto-tune-your-llm-judge-ru-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ru | deepseek/deepseek-v4.1-flash | ✗ | 89.6 | 86.3 | 0✗ | 82 | 80 | 96 | 100 | 75✗ | 74 | 97 | 85 | 76 | $0.00866 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ru-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ru | anthropic/claude-haiku-5.5 | ✗ | 91.3 | 90.6 | 0✗ | 89 | 89 | 97 | 100 | 75✗ | 87 | 96 | 84 | 83 | $0.00829 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ru-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | de | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.3 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00000 | translation-article-into-the-breach-de-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | de | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-de-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | de | deepseek/deepseek-v4.1-flash | ✓ | 98.5 | 98.9 | 100 | 98 | 98 | 99 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-de-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | de | anthropic/claude-haiku-5.5 | ✓ | 98.4 | 98.8 | 100 | 98 | 98 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-de-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | de | deepseek/deepseek-v4.1-flash | ✓ | 99.3 | 98.3 | 100 | 98 | 98 | 98 | 100 | 100 | 98 | 98 | 98 | 98 | $0.01179 | translation-article-auto-tune-your-llm-judge-de-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | de | anthropic/claude-haiku-5.5 | ✓ | 98.5 | 98.8 | 100 | 98 | 100 | 96 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00993 | translation-article-auto-tune-your-llm-judge-de-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | de | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.3 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00916 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-de-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | de | anthropic/claude-haiku-5.5 | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-de-chunk-1-anthropic-claude-haiku-5.5 |
| article | into-the-breach | fr | deepseek/deepseek-v4.1-flash | ✓ | 99.4 | 98.4 | 100 | 98 | 95 | 100 | 100 | 100 | 98 | 98 | 100 | 98 | $0.00000 | translation-article-into-the-breach-fr-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | fr | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-fr-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | fr | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-fr-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | fr | anthropic/claude-haiku-5.5 | ✓ | 97.7 | 97.0 | 100 | 96 | 95 | 98 | 100 | 75✗ | 95 | 98 | 98 | 96 | $0.00000 | translation-article-no-fate-but-what-we-bill-fr-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | fr | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.01022 | translation-article-auto-tune-your-llm-judge-fr-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | fr | anthropic/claude-haiku-5.5 | ✓ | 98.7 | 99.3 | 100 | 98 | 100 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00772 | translation-article-auto-tune-your-llm-judge-fr-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | fr | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.01111 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-fr-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | fr | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00757 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-fr-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | it | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.4 | 100 | 98 | 96 | 99 | 100 | 75✗ | 98 | 98 | 100 | 98 | $0.00000 | translation-article-into-the-breach-it-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | it | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-it-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | it | deepseek/deepseek-v4.1-flash | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-it-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | it | anthropic/claude-haiku-5.5 | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-it-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | it | deepseek/deepseek-v4.1-flash | ✓ | 98.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01123 | translation-article-auto-tune-your-llm-judge-it-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | it | anthropic/claude-haiku-5.5 | ✗ | 91.2 | 90.5 | 0✗ | 93 | 90 | 88 | 89 | 75✗ | 88 | 98 | 91 | 87 | $0.00651 | translation-article-auto-tune-your-llm-judge-it-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | it | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.4 | 100 | 98 | 95 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00826 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-it-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | it | anthropic/claude-haiku-5.5 | ✓ | 99.5 | 98.8 | 100 | 98 | 96 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00612 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-it-anthropic-claude-haiku-5.5-assembled |
| article | into-the-breach | ar | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 95 | 99 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.00000 | translation-article-into-the-breach-ar-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | ar | anthropic/claude-haiku-5.5 | ✓ | 99.3 | 98.1 | 100 | 98 | 95 | 100 | 100 | 100 | 98 | 98 | 98 | 98 | $0.00000 | translation-article-into-the-breach-ar-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | ar | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-ar-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | ar | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-ar-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | ar | deepseek/deepseek-v4.1-flash | ✓ | 98.3 | 98.4 | 100 | 98 | 95 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01087 | translation-article-auto-tune-your-llm-judge-ar-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | ar | anthropic/claude-haiku-5.5 | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-auto-tune-your-llm-judge-ar-chunk-1-anthropic-claude-haiku-5.5 |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ar | deepseek/deepseek-v4.1-flash | ✗ | 91.3 | 90.6 | 0✗ | 88 | 84 | 98 | 100 | 75✗ | 84 | 97 | 89 | 85 | $0.00909 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ar-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | ar | anthropic/claude-haiku-5.5 | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ar-chunk-4-anthropic-claude-haiku-5.5 |
| article | into-the-breach | he | deepseek/deepseek-v4.1-flash | ✗ | 90.9 | 89.8 | 0✗ | 87 | 85 | 95 | 100 | 75✗ | 81 | 98 | 89 | 83 | $0.00000 | translation-article-into-the-breach-he-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | he | anthropic/claude-haiku-5.5 | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-into-the-breach-he-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | he | deepseek/deepseek-v4.1-flash | ✓ | 99.0 | 97.5 | 100 | 95 | 95 | 100 | 100 | 100 | 95 | 100 | 100 | 95 | $0.00000 | translation-article-no-fate-but-what-we-bill-he-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | he | anthropic/claude-haiku-5.5 | ✓ | 99.0 | 97.5 | 100 | 95 | 95 | 100 | 100 | 100 | 95 | 100 | 100 | 95 | $0.00000 | translation-article-no-fate-but-what-we-bill-he-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | he | deepseek/deepseek-v4.1-flash | ✓ | 98.4 | 98.5 | 100 | 98 | 96 | 98 | 100 | 75✗ | 98 | 100 | 100 | 98 | $0.01114 | translation-article-auto-tune-your-llm-judge-he-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | he | anthropic/claude-haiku-5.5 | ✗ | 92.9 | 0.0✗ | — | — | — | — | — | — | — | — | — | — | $0.00831 | translation-article-auto-tune-your-llm-judge-he-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | he | deepseek/deepseek-v4.1-flash | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00876 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-he-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | he | anthropic/claude-haiku-5.5 | ✗ | 0.0 | — | — | — | — | — | — | — | — | — | — | — | — | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-he-chunk-4-anthropic-claude-haiku-5.5 |
| article | into-the-breach | zh | deepseek/deepseek-v4.1-flash | ✓ | 97.8 | 97.0 | 100 | 97 | 96 | 99 | 100 | 75✗ | 94 | 99 | 96 | 95 | $0.00000 | translation-article-into-the-breach-zh-deepseek-deepseek-v4.1-flash-assembled |
| article | into-the-breach | zh | anthropic/claude-haiku-5.5 | ✓ | 97.7 | 96.8 | 100 | 96 | 97 | 100 | 100 | 75✗ | 94 | 99 | 94 | 94 | $0.00000 | translation-article-into-the-breach-zh-anthropic-claude-haiku-5.5-assembled |
| article | no-fate-but-what-we-bill | zh | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00000 | translation-article-no-fate-but-what-we-bill-zh-deepseek-deepseek-v4.1-flash-assembled |
| article | no-fate-but-what-we-bill | zh | anthropic/claude-haiku-5.5 | ✓ | 99.6 | 99.0 | 100 | 98 | 98 | 100 | 100 | 100 | 98 | 100 | 100 | 98 | $0.00000 | translation-article-no-fate-but-what-we-bill-zh-anthropic-claude-haiku-5.5-assembled |
| article | auto-tune-your-llm-judge | zh | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00860 | translation-article-auto-tune-your-llm-judge-zh-deepseek-deepseek-v4.1-flash-assembled |
| article | auto-tune-your-llm-judge | zh | anthropic/claude-haiku-5.5 | ✗ | 83.7 | 88.1 | 0✗ | 83 | 96 | 83 | 80 | 100 | 87 | 95 | 94 | 87 | $0.00744 | translation-article-auto-tune-your-llm-judge-zh-anthropic-claude-haiku-5.5-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | zh | deepseek/deepseek-v4.1-flash | ✓ | 100.0 | 100.0 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | 100 | $0.00682 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-zh-deepseek-deepseek-v4.1-flash-assembled |
| article | how-to-hire-an-ai-engineer-without-getting-burned | zh | anthropic/claude-haiku-5.5 | ✗ | 92.6 | 91.5 | 0✗ | 87 | 92 | 98 | 98 | 100 | 91 | 96 | 84 | 86 | $0.00886 | translation-article-how-to-hire-an-ai-engineer-without-getting-burned-zh-anthropic-claude-haiku-5.5-assembled |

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
| judge:overall | 100 | ✓ | The candidate perfectly satisfies all constraints, preserves MDX structure, accurately translates technical terms and id |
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
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well-executed, faithfully capturing Dan's direct, pragmatic engineering voice |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Fix translation of 'inventory' which was mistranslated as 'inventarían'. |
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
| judge:readability | 89 | ✓ | |
| judge:technicalAccuracy | 95 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 91 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 96 | ✓ | The candidate preserves the article's substance, technical caveats, structural counts, locale-relative assets, and pinne |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Here, 'consequential' means having significant consequences, not being consistent or logically consequent. The r |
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
| judge:readability | 92 | ✓ | |
| judge:technicalAccuracy | 94 | ✓ | |
| judge:coherence | 96 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 93 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 94 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 96 | ✓ | The sole selectable candidate preserves the article's content, technical qualifications, heading counts, MDX structure,  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Remove the duplicated conditional and unnecessary quotation framing while retaining the binding callback verbati |
### article:auto-tune-your-llm-judge · es · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well executed, capturing Dan's direct technical voice and tone accurately. Al |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Aligns better with the parking lot / counter takeaway check idiom for local context while keeping the exact sing |
### article:auto-tune-your-llm-judge · es · anthropic/claude-haiku-5.5 ✗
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
| judge:overall | 99 | ✓ | The translation adheres to the tuteo address form, uses the exact required terminology from the concept sheet, preserves |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Adapt the drive-through metaphor to local takeaway behavior as instructed in the pinned adaptations. | medium: R |
### article:how-to-hire-an-ai-engineer-without-getting-burned · es · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The candidate perfectly adheres to all binding concept sheet terms, pinned adaptations, heading counts, and frontmatter  |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · es · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 85 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 83 | ✓ | |
| judge:relevance | 94 | ✓ | |
| judge:translationQuality | 80 | ✓ | |
| judge:mdxPreservation | 80 | ✓ | |
| judge:culturalAdaptation | 82 | ✓ | |
| judge:languagePurity | 90 | ✓ | |
| judge:overall | 85 | ✓ | The only selectable candidate translates most of the article competently and preserves heading levels, tables, links, in |
| judge:blocking-suggestions | 0 | ✗ medium | high: The entire introduction is missing, including the central hiring argument, the process overview, and the breakout  |
| judge:medium-suggestions | 75 | ✗ low | medium: The original construction is ungrammatical and obscures a central debrief question. This is a medium-priority la |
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
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 97 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation is exceptionally strong, perfectly preserving MDX structure, headings, code blocks, and frontm |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Per terminology sheet, minimumReleaseAge should be kept in English as minimumReleaseAge rather than translated i |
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
| judge:relevance | 96 | ✓ | |
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The candidate strictly follows all prompt instructions, preserves MDX structure and heading counts, adheres to the exact |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 97 | ✓ | |
| judge:overall | 98 | ✓ | The candidate captures Dan's engineering-focused direct style and follows the requested आप-register consistently through |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Correct grammatical gender/case for open doorway ('खुले दरवाज़े से' instead of 'खुली दरवाज़ी से'). |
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
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The candidate strictly follows all MDX structures, handles code fences and imports correctly, maintains the requested fo |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Improve grammatical agreement for 'टिकाऊपन' in Hindi. |
### article:auto-tune-your-llm-judge · hi · deepseek/deepseek-v4.1-flash ✓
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
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly adheres to all binding concept sheet terms, formal आप address throughout, and pinned adaptations. |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · hi · anthropic/claude-haiku-5.5 ✗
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
| judge:overall | 0 | ✗ medium | judge article:auto-tune-your-llm-judge:hi stopped because it hit maxOutputTokens=2000. The output may be truncated; rais |
### article:how-to-hire-an-ai-engineer-without-getting-burned · hi · deepseek/deepseek-v4.1-flash ✓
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 96 | ✓ | The candidate translation adheres to all concept sheet guidelines, maintains exact MDX structure, correctly preserves in |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Add the required gloss for the U.S. Office of Personnel Management as specified in the pinned adaptations. |
### article:how-to-hire-an-ai-engineer-without-getting-burned · hi · anthropic/claude-haiku-5.5 ✗
**Error**: translation article:how-to-hire-an-ai-engineer-without-getting-burned:hi:chunk-4 stopped because it hit maxOutputTokens=6000. The output may be truncated; raise the model max= value or reduce the translation chunk size before trusting this candidate. (partial stream id: translation-article-how-to-hire-an-ai-engineer-without-getting-burned-hi-chunk-4-anthropic-claude-haiku-5.5)
| Scorer | Score | Status |
| --- | --- | --- |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate strictly follows all structural guidelines, frontmatter and image path rules, heading counts, register, an |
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
| judge:overall | 100 | ✓ | The candidate strictly follows all prompt instructions, respects all pinned adaptations and concept sheet guidelines (su |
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
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all concept sheet terminology and pinned adaptations, preserves all MDX imports, frontmat |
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
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly follows all concept sheet rules, register guidelines, and pinned adaptations (including the title |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Align more closely with the technical tone and literal nuance of 'ticket queue' in orchestration contexts. |
### article:auto-tune-your-llm-judge · ja · deepseek/deepseek-v4.1-flash ✓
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
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation is exceptionally strong, perfectly adhering to all glossary constraints, heading structures, S |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: The term 'prompt' should be translated to 'プロンプト' in reader-facing frontmatter when not referring strictly to a  |
### article:auto-tune-your-llm-judge · ja · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| integrity:table-count | 0 | ✗ medium | /auto-tune-your-llm-judge/ja/index.mdx changed Markdown tables from 3 to 4. |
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
| judge:readability | 62 | ✗ low | |
| judge:technicalAccuracy | 84 | ✓ | |
| judge:coherence | 65 | ✗ low | |
| judge:relevance | 94 | ✓ | |
| judge:translationQuality | 60 | ✗ low | |
| judge:mdxPreservation | 78 | ✓ | |
| judge:culturalAdaptation | 79 | ✓ | |
| judge:languagePurity | 62 | ✗ low | |
| judge:overall | 73 | ✓ | Only one candidate is selectable. Its Japanese passages are generally fluent and several cultural callbacks work well, b |
| judge:blocking-suggestions | 0 | ✗ medium | high: The opening result and explicit rerun are omitted. Restoring them makes the sarcastic release reaction and subsequ |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ja · deepseek/deepseek-v4.1-flash ✗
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
| judge:readability | 85 | ✓ | |
| judge:technicalAccuracy | 90 | ✓ | |
| judge:coherence | 90 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 86 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 86 | ✓ | |
| judge:languagePurity | 94 | ✓ | |
| judge:overall | 91 | ✓ | The sole selectable candidate preserves the article's structure, heading levels, tables, markup, links, and locale-relat |
| judge:blocking-suggestions | 0 | ✗ medium | high: The source says 'eval report'; the binding terminology explicitly requires 評価（eval） for singular 'eval'. |
| judge:medium-suggestions | 75 | ✗ low | medium: The opening immediately switches to plain-form narration despite the binding requirement to address readers cons |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ja · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 77 | ✓ | |
| judge:technicalAccuracy | 81 | ✓ | |
| judge:coherence | 78 | ✓ | |
| judge:relevance | 94 | ✓ | |
| judge:translationQuality | 75 | ✓ | |
| judge:mdxPreservation | 82 | ✓ | |
| judge:culturalAdaptation | 86 | ✓ | |
| judge:languagePurity | 78 | ✓ | |
| judge:overall | 81 | ✓ | The sole selectable candidate preserves heading levels, tables, asset paths, and most of the article's practical tone. H |
| judge:blocking-suggestions | 0 | ✗ medium | high: The entire introduction is missing, including the duplicate-refund setup, the central hiring principle, the breako |
| judge:medium-suggestions | 75 | ✗ low | medium: The literal buying expression and 'failure surface' rendering obscure the technical tradeoff: model benefits mus |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate strictly follows all concept sheet rules, uses the informal singular 'ты' address throughout, accurately a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:overall | 100 | ✓ | The candidate strictly follows all concept sheet rules, register constraints, tone guidelines, and pinned adaptations. A |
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
| judge:overall | 100 | ✓ | The candidate strictly follows all structural guidelines, frontmatter localization rules, asset paths, and heading count |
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
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The translation faithfully captures Dan's direct, conversational engineering tone, respects all target terminology and p |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · ru · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The candidate perfectly adheres to all prompt requirements, including the binding informal second-person singular addres |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · ru · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 100 | ✓ | The candidate strictly follows all structural, technical, and localized frontmatter requirements, perfectly preserves MD |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:readability | 74 | ✓ | |
| judge:technicalAccuracy | 85 | ✓ | |
| judge:coherence | 82 | ✓ | |
| judge:relevance | 97 | ✓ | |
| judge:translationQuality | 76 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 80 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 86 | ✓ | The only selectable candidate is substantially complete and preserves heading levels, tables, blockquotes, markup, links |
| judge:blocking-suggestions | 0 | ✗ medium | high: The binding terminology explicitly requires «оценка качества (evals)» for evaluation. | high: This occurrence of e |
| judge:medium-suggestions | 75 | ✗ low | medium: Incorrect gender agreement and awkward adverbial wording impair readability. The replacement preserves the inten |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ru · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 87 | ✓ | |
| judge:technicalAccuracy | 84 | ✓ | |
| judge:coherence | 89 | ✓ | |
| judge:relevance | 96 | ✓ | |
| judge:translationQuality | 83 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 89 | ✓ | |
| judge:languagePurity | 97 | ✓ | |
| judge:overall | 91 | ✓ | The sole selectable candidate is complete, generally readable, and preserves headings, tables, markup, links, and locali |
| judge:blocking-suggestions | 0 | ✗ medium | high: The source says six weeks, not half a year. This materially changes the stated hiring timeline. | high: The bindin |
| judge:medium-suggestions | 75 | ✗ low | medium: This interview prompt switches to informal singular address despite the sheet's final instruction to use вы cons |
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
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate is exceptionally strong, perfectly adhering to the binding concept sheet (informal 'du' throughout, requir |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Slightly closer polish for the metaphorical punchline while preserving the required compound/phrase balance. |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well-executed, adhering strictly to the informal 'du' register, correctly app |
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
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all prompt requirements, concept sheet terminology, and pinned cultural adaptations. Fron |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Fix compound capitalization for 'audit logs' in German. |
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
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly adheres to all binding concept sheets, pinned adaptations, frontmatter metadata, and MDX structur |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Translate inline code snippet text to German for consistency while keeping variable names and syntax intact. |
### article:auto-tune-your-llm-judge · de · deepseek/deepseek-v4.1-flash ✓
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
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly follows all concept sheet rules, terminology bindings, pinned adaptations, heading counts, and fr |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · de · anthropic/claude-haiku-5.5 ✓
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
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 96 | ✓ | |
| judge:overall | 99 | ✓ | The candidate captures the technical engineering tone, adheres strictly to the register (informal singular 'du'), follow |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Translate the untranslated English sentence into German to maintain language purity. | medium: Translate the unt |
### article:how-to-hire-an-ai-engineer-without-getting-burned · de · deepseek/deepseek-v4.1-flash ✓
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
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The translation faithfully adheres to the Sie-form throughout, strictly follows all concept sheet terminology and pinned |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Aligns better with the phrasing instruction and natural German imperative structure. |
### article:how-to-hire-an-ai-engineer-without-getting-burned · de · anthropic/claude-haiku-5.5 ✗
**Error**: translation article:how-to-hire-an-ai-engineer-without-getting-burned:de:chunk-1 stopped because it hit maxOutputTokens=5208. The output may be truncated; raise the model max= value or reduce the translation chunk size before trusting this candidate. (partial stream id: translation-article-how-to-hire-an-ai-engineer-without-getting-burned-de-chunk-1-anthropic-claude-haiku-5.5)
| Scorer | Score | Status |
| --- | --- | --- |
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
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 98 | ✓ | The candidate strictly follows all formatting constraints, heading structures, image relative path requirements, tone gu |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:overall | 100 | ✓ | The candidate flawlessly adheres to all prompt requirements, terminology bindings, pinned adaptations, and register guid |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate translation successfully adheres to all structural constraints, heading counts, MDX component imports, ass |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:readability | 95 | ✓ | |
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 96 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 96 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 97 | ✓ | The translation adheres strictly to the target register, terminology sheet, and pinned cultural adaptations. Frontmatter |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Translate the English word 'per attempt' in the code block comment and add French spacing conventions for percen |
### article:auto-tune-your-llm-judge · fr · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The translation perfectly implements all concept sheet terms, pinned adaptations, heading counts, and code/frontmatter s |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · fr · anthropic/claude-haiku-5.5 ✓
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
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly adheres to all constraints, uses the exact required « vous » register and concept-sheet terminolo |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Aligns the drive-through metaphor more naturally with European takeaway habits as specified in pinned adaptation |
### article:how-to-hire-an-ai-engineer-without-getting-burned · fr · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The candidate perfectly captures Dan's direct, pragmatic tone in French, adheres strictly to the voûtement (vous) regist |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · fr · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well-crafted, adhering strictly to all binding terminology, concept-sheet gui |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 98 | ✓ | The candidate is exceptionally strong, perfectly adhering to the binding second-person singular address ('tu'), all term |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Align heading style with standard Italian article formatting while preserving the concept-sheet heading structur |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The candidate perfectly adheres to all constraints, including terminology rules, informal second-person singular address |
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
| judge:overall | 99 | ✓ | The translation adheres strictly to all concepts, terminology, pinned adaptations, tone guidelines, and structural requi |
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
| judge:readability | 98 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate strictly follows all concept sheet terminology and pinned adaptations, preserves all frontmatter, imports, |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · it · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 99 | ✓ | The candidate strictly follows all prompt constraints, exact pins (including 'Ottimo. Si va in produzione.', Latin forma |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Align slightly closer to the takeaway ordering context without altering the natural Italian flow. |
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
| judge:readability | 88 | ✓ | |
| judge:technicalAccuracy | 91 | ✓ | |
| judge:coherence | 93 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 87 | ✓ | |
| judge:mdxPreservation | 89 | ✓ | |
| judge:culturalAdaptation | 90 | ✓ | |
| judge:languagePurity | 88 | ✓ | |
| judge:overall | 91 | ✓ | The sole selectable candidate is mostly fluent and preserves the article's structure, technical argument, and informal s |
| judge:blocking-suggestions | 0 | ✗ medium | high: An entire substantive paragraph remains untranslated in the Italian body. | high: The preservation rule requires f |
| judge:medium-suggestions | 75 | ✗ low | medium: The binding adaptation requires a counter or courier setting rather than the original parking-lot reference. Thi |
### article:how-to-hire-an-ai-engineer-without-getting-burned · it · deepseek/deepseek-v4.1-flash ✓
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 98 | ✓ | The candidate translation is exceptionally well-executed, adhering strictly to the required Lei register, preserving all |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Correct the imperative form to align with the required Lei (formal) register specified in the concept sheet. | m |
### article:how-to-hire-an-ai-engineer-without-getting-burned · it · anthropic/claude-haiku-5.5 ✓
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
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well executed, strictly respects the formal Lei register throughout, perfectl |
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
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 99 | ✓ | The translation successfully captures Dan's direct, pragmatic voice in second-person singular ('أنت') and accurately fol |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Refine the translation of 'riskiest window' to align better with local idiom. |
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
| judge:technicalAccuracy | 98 | ✓ | |
| judge:coherence | 98 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 98 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 98 | ✓ | The selected translation candidate is exceptionally faithful to the source text, correctly implements all technical term |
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
| judge:overall | 100 | ✓ | The translation candidate impeccably follows all concept sheet terminology, address forms, pinned cultural adaptations,  |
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
| judge:readability | 100 | ✓ | |
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 100 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 100 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 100 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 100 | ✓ | The translation perfectly implements all concept sheet terminology, tone guidelines, and pinned adaptations while mainta |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · ar · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 98 | ✓ | The translation adheres strictly to the concept sheet, technical terminology, pinned adaptations, and MDX structure. The |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Closer adaptation of the parking lot takeaway bag reference in the source. |
### article:auto-tune-your-llm-judge · ar · anthropic/claude-haiku-5.5 ✗
**Error**: translation article:auto-tune-your-llm-judge:ar:chunk-1 stopped because it hit maxOutputTokens=6000. The output may be truncated; raise the model max= value or reduce the translation chunk size before trusting this candidate. (partial stream id: translation-article-auto-tune-your-llm-judge-ar-chunk-1-anthropic-claude-haiku-5.5)
| Scorer | Score | Status |
| --- | --- | --- |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ar · deepseek/deepseek-v4.1-flash ✗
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
| judge:readability | 84 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 88 | ✓ | |
| judge:relevance | 97 | ✓ | |
| judge:translationQuality | 85 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 84 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 91 | ✓ | The only selectable candidate is complete and structurally faithful: headings, tables, blockquotes, markup, inline code, |
| judge:blocking-suggestions | 0 | ✗ medium | high: The binding adaptation explicitly requires permission to question an unsupported plan. The current heading retains |
| judge:medium-suggestions | 75 | ✗ low | medium: The plural imperatives switch away from the required singular masculine address to the reader. | medium: The cur |
### article:how-to-hire-an-ai-engineer-without-getting-burned · ar · anthropic/claude-haiku-5.5 ✗
**Error**: translation article:how-to-hire-an-ai-engineer-without-getting-burned:ar:chunk-4 stopped because it hit maxOutputTokens=6000. The output may be truncated; raise the model max= value or reduce the translation chunk size before trusting this candidate. (partial stream id: translation-article-how-to-hire-an-ai-engineer-without-getting-burned-ar-chunk-4-anthropic-claude-haiku-5.5)
| Scorer | Score | Status |
| --- | --- | --- |
### article:into-the-breach · he · deepseek/deepseek-v4.1-flash ✗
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
| judge:readability | 81 | ✓ | |
| judge:technicalAccuracy | 89 | ✓ | |
| judge:coherence | 87 | ✓ | |
| judge:relevance | 98 | ✓ | |
| judge:translationQuality | 83 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 85 | ✓ | |
| judge:languagePurity | 95 | ✓ | |
| judge:overall | 90 | ✓ | The sole selectable candidate preserves heading counts, fenced code, HTML, links, and locale-relative assets, with no su |
| judge:blocking-suggestions | 0 | ✗ medium | high: The glossary explicitly requires this exact rendering of 'supply chain'. Apply to the prose, image description, an |
| judge:medium-suggestions | 75 | ✗ low | medium: The binding address convention requires singular second person. The pin's example is illustrative, not a require |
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
| judge:overall | 100 | ✓ | The candidate translation is exceptionally well-executed, strictly adhering to all concept sheet terminology, pinned cul |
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
| judge:technicalAccuracy | 100 | ✓ | |
| judge:coherence | 95 | ✓ | |
| judge:relevance | 100 | ✓ | |
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 95 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 98 | ✓ | The candidate successfully translates the MDX file into Hebrew while meticulously observing the concept sheet, tone requ |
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
| judge:overall | 98 | ✓ | The translation candidate accurately follows the concept sheet terminology, respects all pinned adaptations (including t |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · he · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 99 | ✓ | The candidate translation is exceptionally well-executed, faithfully preserving all Markdown/MDX structures, heading cou |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: Fix literal/awkward phrasing ('חסרת מזיק') to accurately reflect 'Variance is only harmless when it cannot chang |
### article:auto-tune-your-llm-judge · he · anthropic/claude-haiku-5.5 ✗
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
| judge:overall | 0 | ✗ medium | Judge returned no parseable scores. |
### article:how-to-hire-an-ai-engineer-without-getting-burned · he · deepseek/deepseek-v4.1-flash ✓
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
| judge:culturalAdaptation | 98 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 99 | ✓ | The candidate translation precisely follows all structural requirements, concept sheet rules, and pinned adaptations. It |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · he · anthropic/claude-haiku-5.5 ✗
**Error**: translation article:how-to-hire-an-ai-engineer-without-getting-burned:he:chunk-4 stopped because it hit maxOutputTokens=6000. The output may be truncated; raise the model max= value or reduce the translation chunk size before trusting this candidate. (partial stream id: translation-article-how-to-hire-an-ai-engineer-without-getting-burned-he-chunk-4-anthropic-claude-haiku-5.5)
| Scorer | Score | Status |
| --- | --- | --- |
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
| judge:readability | 94 | ✓ | |
| judge:technicalAccuracy | 96 | ✓ | |
| judge:coherence | 97 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 95 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 99 | ✓ | |
| judge:overall | 97 | ✓ | The sole selectable candidate is faithful, readable, and preserves the source's structure, code, links, and locale-relat |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: The binding adaptation requires making the window's defensive purpose explicit. This short clarification preserv |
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
| judge:readability | 94 | ✓ | |
| judge:technicalAccuracy | 94 | ✓ | |
| judge:coherence | 96 | ✓ | |
| judge:relevance | 99 | ✓ | |
| judge:translationQuality | 94 | ✓ | |
| judge:mdxPreservation | 100 | ✓ | |
| judge:culturalAdaptation | 97 | ✓ | |
| judge:languagePurity | 100 | ✓ | |
| judge:overall | 97 | ✓ | The sole selectable candidate is strong overall: it preserves headings, code, markup, links, and locale-relative asset p |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 75 | ✗ low | medium: The control delays accepting or installing newly published package versions, not publishing packages. The curren |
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
| judge:overall | 100 | ✓ | The candidate strictly follows all concept sheet terminology, tone guidelines, and pinned cultural adaptations. All MDX  |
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
| judge:overall | 99 | ✓ | The candidate strictly follows all concept sheet terminology and pinned adaptations, preserves all frontmatter, image pa |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · zh · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The candidate strictly adheres to the translation concept sheet, correct glossary terminology, pinned adaptations, exact |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:auto-tune-your-llm-judge · zh · anthropic/claude-haiku-5.5 ✗
| Scorer | Score | Status |
| --- | --- | --- |
| integrity:llm-instruction-leak | 0 | ✗ high | /auto-tune-your-llm-judge/zh/index.mdx appears to contain leaked LLM instructions or wrapper text matching /\b(?:translate|translation instructions|system prompt|user prompt)\b/i. |
| heading-counts-by-level | 0 | ✗ high | H2: English has 8, translation has 9 |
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
| judge:readability | 87 | ✓ | |
| judge:technicalAccuracy | 94 | ✓ | |
| judge:coherence | 83 | ✓ | |
| judge:relevance | 95 | ✓ | |
| judge:translationQuality | 87 | ✓ | |
| judge:mdxPreservation | 80 | ✓ | |
| judge:culturalAdaptation | 96 | ✓ | |
| judge:languagePurity | 83 | ✓ | |
| judge:overall | 88 | ✓ | The only selectable candidate is mostly fluent and faithful, with preserved code, asset paths, and strong handling of th |
| judge:blocking-suggestions | 0 | ✗ medium | high: Removes leaked translation-task narration and an extra H2 absent from the source, restoring the required heading c |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · zh · deepseek/deepseek-v4.1-flash ✓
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
| judge:overall | 100 | ✓ | The translation is exceptionally fluent, strictly follows all terminology guidelines, accurately captures Dan's direct a |
| judge:blocking-suggestions | 100 | ✓ | |
| judge:medium-suggestions | 100 | ✓ | |
### article:how-to-hire-an-ai-engineer-without-getting-burned · zh · anthropic/claude-haiku-5.5 ✗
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
| judge:readability | 91 | ✓ | |
| judge:technicalAccuracy | 84 | ✓ | |
| judge:coherence | 87 | ✓ | |
| judge:relevance | 96 | ✓ | |
| judge:translationQuality | 86 | ✓ | |
| judge:mdxPreservation | 98 | ✓ | |
| judge:culturalAdaptation | 92 | ✓ | |
| judge:languagePurity | 98 | ✓ | |
| judge:overall | 92 | ✓ | The only selectable candidate is generally fluent, direct, and culturally well adapted. Heading counts, tables, blockquo |
| judge:blocking-suggestions | 0 | ✗ medium | high: All three body paragraphs of question 3 are missing, removing essential guidance on enforced permissions, spending |
| judge:medium-suggestions | 100 | ✓ | |