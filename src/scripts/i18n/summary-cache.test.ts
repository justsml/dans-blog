import { expect, test } from "bun:test";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { loadOrCreateSummary } from "./summary-cache.ts";
import { usageFromResult } from "./llm-telemetry.ts";

test("parallel locale runs share English context without re-billing its usage", async () => {
  const dir = mkdtempSync(join(tmpdir(), "i18n-summary-"));
  let calls = 0;
  const generate = async () => {
    calls++;
    return { text: "A concise English summary.", usage: usageFromResult({ inputTokens: 100 }, 5) };
  };
  try {
    const options = { cacheDir: dir, requestKey: "source+model+prompt", generate };
    const results = await Promise.all(Array.from({ length: 10 }, () => loadOrCreateSummary(options)));
    expect(calls).toBe(1);
    expect(results.filter((result) => result.usage)).toHaveLength(1);
    expect(results.every((result) => result.text === "A concise English summary.")).toBe(true);
    await loadOrCreateSummary({ ...options, requestKey: "changed source, model or prompt" });
    expect(calls).toBe(2);
    await loadOrCreateSummary({ ...options, refresh: true });
    expect(calls).toBe(3);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test("failed preparation releases its lock and never becomes cached context", async () => {
  const dir = mkdtempSync(join(tmpdir(), "i18n-summary-failure-"));
  const options = { cacheDir: dir, requestKey: "retry" };
  try {
    await expect(loadOrCreateSummary({ ...options, generate: async () => { throw new Error("provider failed"); } })).rejects.toThrow("provider failed");
    const result = await loadOrCreateSummary({ ...options, generate: async () => ({ text: "Recovered", usage: usageFromResult(undefined, 1) }) });
    expect(result.text).toBe("Recovered");
    expect(result.usage).toBeDefined();
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
