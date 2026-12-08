import { createHash, randomUUID } from "node:crypto";
import { existsSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { withCacheLock } from "./cache-lock.ts";
import type { TranslationTelemetry } from "./llm-telemetry.ts";

/** English context is locale-independent. Cache by the complete request, not just the article. */
export async function loadOrCreateSummary(options: {
  cacheDir: string;
  requestKey: string;
  refresh?: boolean;
  generate: () => Promise<{ text: string; usage: TranslationTelemetry }>;
}): Promise<{ text: string; usage?: TranslationTelemetry }> {
  const key = createHash("sha256").update(options.requestKey).digest("hex");
  const path = join(options.cacheDir, "summaries", `${key}.json`);
  return withCacheLock(`${path}.lock`, async () => {
    if (!options.refresh && existsSync(path)) {
      try {
        const value = JSON.parse(readFileSync(path, "utf8"));
        if (value.version === 1 && value.key === key && typeof value.text === "string" && value.text.trim()) {
          // Reused preparation has no new token usage or provider charge.
          return { text: value.text };
        }
      } catch {
        // A corrupt cache is replaceable; a failed generation is never cached.
      }
    }
    const result = await options.generate();
    if (!result.text.trim()) throw new Error("Cannot cache an empty article summary.");
    const temp = `${path}.${randomUUID()}.tmp`;
    writeFileSync(temp, JSON.stringify({ version: 1, key, text: result.text }) + "\n");
    renameSync(temp, path);
    return result;
  });
}
