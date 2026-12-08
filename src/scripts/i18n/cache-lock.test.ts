import { expect, test } from "bun:test";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("independent candidate processes serialize cache misses", async () => {
  const dir = mkdtempSync(join(tmpdir(), "i18n-process-cache-"));
  const worker = `
    import { existsSync, appendFileSync, writeFileSync } from "node:fs";
    import { withCacheLock } from ${JSON.stringify(new URL("./cache-lock.ts", import.meta.url).pathname)};
    const dir = process.argv[1];
    await withCacheLock(dir + "/work.lock", async () => {
      if (existsSync(dir + "/result")) return;
      appendFileSync(dir + "/calls", "paid call\\n");
      await Bun.sleep(100);
      writeFileSync(dir + "/result", "done");
    });
  `;
  const children = Array.from({ length: 4 }, () => Bun.spawn([process.execPath, "--eval", worker, dir], { stdout: "pipe", stderr: "pipe" }));
  try {
    for (const child of children) {
      const error = await new Response(child.stderr).text();
      expect(await child.exited, error).toBe(0);
    }
    expect(readFileSync(join(dir, "calls"), "utf8")).toBe("paid call\n");
    expect(readFileSync(join(dir, "result"), "utf8")).toBe("done");
  } finally {
    children.forEach((child) => child.kill());
    rmSync(dir, { recursive: true, force: true });
  }
});
