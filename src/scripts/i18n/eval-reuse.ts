type ReplayRecord = Record<string, any>;

/** Select saved output only from its matching run and unchanged English source. */
export function findReusableEvalTranslation(options: {
  records: ReplayRecord[];
  inputId: string;
  model: string;
  locale: string;
  sourceHash: string;
  conceptSourceHash: string;
}): ReplayRecord | undefined {
  const { records, inputId, model, locale, sourceHash, conceptSourceHash } = options;
  const previousIndex = records.findLastIndex((row) => row.event === "case_finished" && row.inputId === inputId && row.model === model);
  const previous = records[previousIndex];
  if (!previous) return undefined;
  const refinedIndex = records.findLastIndex((row) => row.event === "translation_refined" && row.inputId === inputId && row.model === model);
  const refined = refinedIndex > previousIndex ? records[refinedIndex] : undefined;
  const stream = refined ?? records.find((row) => row.event === "stream_finished" &&
    row.streamId === previous.streamId && row.reuseSourceDir === previous.reuseSourceDir);
  if (!stream || stream.finishReason === "length") return undefined;
  const previousRun = records.find((row) => row.event === "run_started" && row.reuseSourceDir === previous.reuseSourceDir);
  const prepared = records.find((row) => row.event === "concept_prepared" && row.inputId === inputId && row.reuseSourceDir === previous.reuseSourceDir);
  if (refined?.sourceHash !== sourceHash && previousRun?.sourceHashes?.[inputId] !== sourceHash &&
      !prepared?.path?.endsWith(`${locale}-${conceptSourceHash}-v1.json`)) {
    throw new Error(`Cannot reuse ${inputId}: source identity is unavailable or changed.`);
  }
  if (typeof stream.text !== "string" || stream.text.trim() === "") throw new Error(`Cannot reuse empty output for ${inputId}`);
  return stream;
}
