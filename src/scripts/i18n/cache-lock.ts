import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** Serialize cache misses across candidate subprocesses, then recheck the cache inside work. */
export async function withCacheLock<T>(path: string, work: () => Promise<T>): Promise<T> {
  mkdirSync(dirname(path), { recursive: true });
  const deadline = Date.now() + 30 * 60_000;
  for (;;) {
    try {
      mkdirSync(path);
      break;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
      try {
        const pid = Number(readFileSync(`${path}/pid`, "utf8"));
        if (Number.isInteger(pid) && pid > 0) {
          try {
            process.kill(pid, 0);
          } catch (error) {
            if ((error as NodeJS.ErrnoException).code === "ESRCH") {
              throw new Error(`Orphaned cache lock from process ${pid}; remove ${path} before retrying.`);
            }
          }
        }
      } catch (error) {
        const code = (error as NodeJS.ErrnoException).code;
        if (code !== "ENOENT" && code !== "EEXIST") throw error;
        // A process can die between mkdir and writing its pid.
        try {
          if (Date.now() - statSync(path).mtimeMs > 60_000) {
            throw new Error(`Incomplete cache lock; remove ${path} before retrying.`);
          }
        } catch (error) {
          if (!["ENOENT", "EEXIST"].includes((error as NodeJS.ErrnoException).code ?? "")) throw error;
        }
      }
      if (Date.now() >= deadline) throw new Error(`Timed out waiting for cache lock: ${path}`);
      await new Promise((resolve) => setTimeout(resolve, 50));
    }
  }
  try {
    writeFileSync(`${path}/pid`, String(process.pid));
    return await work();
  } finally {
    rmSync(path, { recursive: true, force: true });
  }
}
