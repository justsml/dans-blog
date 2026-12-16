import { expect, test } from "bun:test";
import { findReusableEvalTranslation } from "./eval-reuse.ts";

const options = { inputId: "article:post:es", model: "model", locale: "es", sourceHash: "source", conceptSourceHash: "short-source" };
const run = (directory: string, text: string) => [
  { event: "run_started", reuseSourceDir: directory, sourceHashes: { [options.inputId]: "source" } },
  { event: "stream_finished", reuseSourceDir: directory, streamId: "same-stream-id", text },
  { event: "case_finished", reuseSourceDir: directory, inputId: options.inputId, model: options.model, streamId: "same-stream-id" },
];

test("later results reuse the output from their own run, even when stream IDs repeat", () => {
  const records = [...run("first", "Original"), ...run("later", "Corrected")];
  expect(findReusableEvalTranslation({ ...options, records })?.text).toBe("Corrected");
});

test("changed or unrecorded source identity blocks paid-result reuse", () => {
  expect(() => findReusableEvalTranslation({ ...options, records: run("first", "Original"), sourceHash: "changed" })).toThrow("source identity");
});

test("truncated generations are retried, while reviewed patches retain their exact text", () => {
  const records = run("first", "Partial");
  Object.assign(records[1], { finishReason: "length" });
  expect(findReusableEvalTranslation({ ...options, records })).toBeUndefined();
  records.push({ event: "translation_refined", inputId: options.inputId, model: options.model, sourceHash: "source", text: "Reviewed correction", streamId: "refined", reuseSourceDir: "first" } as any);
  expect(findReusableEvalTranslation({ ...options, records })?.text).toBe("Reviewed correction");
  records.push(...run("new-generation", "New paid output"));
  expect(findReusableEvalTranslation({ ...options, records })?.text).toBe("New paid output");
});
