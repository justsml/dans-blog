/** Recover saved eval results after a telemetry outage, without repeating inference. */
import "dotenv/config";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";
import { sdkAccounting } from "./cost-accounting.ts";
import { exportLangfuseBackfill, listLangfuseObservations, type BackfillDraft } from "./langfuse-v4.ts";
import { langfuseConnection, projectEvalScores, sendTranslationScores } from "./langfuse-score-projection.ts";

const runDir = resolve(process.argv[2] ?? "");
if (!process.argv[2]) throw Error("Usage: bun backfill-eval-langfuse.ts RUN_DIRECTORY");
const connection = langfuseConnection();
if (!connection) throw Error("Langfuse configuration required");
const project = await fetch(connection.base + "/api/public/projects", { headers: connection.headers, signal: AbortSignal.timeout(15000) });
if (!project.ok) throw Error(`Project lookup HTTP ${project.status}`);
const projects = (await project.json()).data;
if (projects.length !== 1 || projects[0].name !== "dans-blog") throw Error("Refusing backfill outside dans-blog");

const hash = (value: string) => createHash("sha256").update(value).digest("hex");
const records = readFileSync(join(runDir, "run.jsonl"), "utf8").trim().split("\n").map((line) => JSON.parse(line));
const run = records.find((item) => item.event === "run_started");
const cases = records.filter((item) => item.event === "case_finished");
const receipts = [];
for (const result of cases) {
  const traceId = hash(`eval-outage-recovery:${run.runId}:${result.inputId}:${result.model}`).slice(0, 32);
  const streams = records.filter((item) => item.event === "stream_finished" && !item.assembled &&
    (item.inputId === result.inputId || item.inputId.startsWith(result.inputId + ":")) &&
    (item.model === result.model || item.model.endsWith(`-for-${result.model}`)));
  const start = streams.reduce((earliest, item) => Math.min(earliest, Date.parse(item.at) - item.durationMs), Date.parse(result.at));
  const at = new Date(start).toISOString();
  const drafts: BackfillDraft[] = [{ type: "trace-create", timestamp: at, body: {
    id: traceId, name: `eval:${result.inputId}`, timestamp: at,
    input: { inputId: result.inputId, model: result.model }, output: result,
    tags: ["i18n-eval", "outage-recovery", "backfill"],
    metadata: { backfill: true, originalRunId: run.runId, experimentId: run.experimentId, variantId: run.variantId,
      slug: result.slug, locale: result.locale, model: result.model,
      originalTraceIdUnavailable: true, source: join(runDir, "run.jsonl") },
  } }];
  for (const stream of streams) {
    const modelId = (stream.phase === "judge" ? stream.model.slice(0, -(`-for-${result.model}`).length) : stream.model).replace(/^openrouter\//, "");
    const accounting = sdkAccounting({ modelId, usage: stream.usage, providerMetadata: stream.providerMetadata });
    drafts.push({ type: "generation-create", timestamp: stream.at, body: {
      id: hash(`${traceId}:${stream.streamId}`).slice(0, 16), traceId, name: stream.phase, model: modelId,
      startTime: new Date(Date.parse(stream.at) - stream.durationMs).toISOString(), endTime: stream.at,
      output: stream.text, usageDetails: accounting.usageDetails, costDetails: accounting.costDetails,
      metadata: { ...accounting.metadata, originalStreamId: stream.streamId, inputUnavailable: "Original eval log did not save the complete request prompt." },
    } });
  }
  await exportLangfuseBackfill(drafts);
  const observationId = hash(traceId + ":root").slice(0, 16);
  await sendTranslationScores(projectEvalScores(`eval:${result.inputId}`, result.scores, { traceId, observationId }), result.at);
  let observations: any[] = [];
  for (let attempt = 0; attempt < 8; attempt++) {
    observations = await listLangfuseObservations({ traceId });
    if (observations.length >= drafts.length) break;
    await Bun.sleep(500);
  }
  if (observations.length < drafts.length) throw Error(`Incomplete readback for ${traceId}`);
  receipts.push({ traceId, observationId, observations: observations.length, inputId: result.inputId, model: result.model });
}
writeFileSync(join(runDir, "dev04-langfuse-recovery.json"), JSON.stringify({ recoveredAt: new Date().toISOString(), projectId: projects[0].id, cases: receipts }, null, 2) + "\n");
console.log(JSON.stringify({ recoveredCases: receipts.length, verifiedObservations: receipts.reduce((n, item) => n + item.observations, 0), project: "dans-blog" }));
