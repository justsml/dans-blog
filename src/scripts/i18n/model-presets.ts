/** Models run by default; the full catalog below stays addressable by --models shorthand. */
export const DEFAULT_TRANSLATION_MODELS = [
  "openrouter/openai/gpt-6.1-sol",
  "openrouter/anthropic/claude-haiku-5.5",
  "openrouter/z-ai/glm-5.3-flash",
  "openrouter/deepseek/deepseek-v4.1-flash",
  "openrouter/google/gemini-3.5-flash-lite",
] as const;

export const CHEAP_FAST_TRANSLATION_MODELS = [
  "openrouter/tencent/hy4-flash",
  "openrouter/anthropic/claude-haiku-5.5",
  "openrouter/openai/gpt-5.6-luna",
  "openrouter/openai/gpt-6.1-sol",
  "openrouter/z-ai/glm-5.3-flash",
  "openrouter/deepseek/deepseek-v4.1-flash",
  "openrouter/qwen/qwen3.8-max",
  "openrouter/google/gemini-3.8-flash",
  "openrouter/google/gemini-3.5-flash-lite",
  "openrouter/deepseek/deepseek-v3.2",
  "openrouter/qwen/qwen3-32b:nitro",
  "openrouter/moonshotai/kimi-k2.5",
  "openrouter/moonshotai/kimi-k2.6",
  "openrouter/google/gemma-4-26b-a4b-it:nitro",
  "openrouter/google/gemma-4-31b-it:nitro",
  "openrouter/minimax/minimax-m2.5:nitro",
  "openrouter/minimax/minimax-m2.7",
  "openrouter/minimax/minimax-m2.5",
] as const;

// Shorthands for models that were retired; they resolve to the replacement we
// swapped in, so existing --models flags and scripts keep working.
const DEPRECATED_MODEL_ALIASES: Record<string, (typeof CHEAP_FAST_TRANSLATION_MODELS)[number]> = {
  // openrouter/openai/gpt-oss-120b:nitro
  nitro: "openrouter/openai/gpt-5.6-luna",
};

export function resolveCheapFastTranslationModel(input: string) {
  const trimmed = input.trim();
  if (trimmed === "") return trimmed;

  // A bare `openai/<model>` is an explicit request for first-party OpenAI.
  // Without this the fuzzy match below rewrites it to the `openrouter/openai/...`
  // preset, silently routing through OpenRouter and paying its markup.
  if (trimmed.startsWith("openai/")) return trimmed;

  const normalized = normalizeModelSearchText(trimmed);
  const aliased = DEPRECATED_MODEL_ALIASES[normalized];
  if (aliased) return aliased;

  return CHEAP_FAST_TRANSLATION_MODELS.find((model) => {
    const normalizedModel = normalizeModelSearchText(model);
    const normalizedWithoutProvider = normalizeModelSearchText(model.replace(/^openrouter\//, ""));
    return normalizedModel.includes(normalized) || normalizedWithoutProvider.includes(normalized);
  }) ?? trimmed;
}

export function resolveCheapFastTranslationModels(inputs: string[]) {
  return inputs.map(resolveCheapFastTranslationModel);
}

function normalizeModelSearchText(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/^openrouter\//, "");
}
