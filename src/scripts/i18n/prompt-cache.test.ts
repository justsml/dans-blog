import { expect, test } from "bun:test";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";
import { generateText } from "ai";
import { cachedUserMessage, plainUserMessage } from "./llm-telemetry.ts";

test("cache hints survive the installed SDK's OpenRouter request serialization", async () => {
  const requests: any[] = [];
  const provider = createOpenRouter({
    apiKey: "mock-key",
    fetch: Object.assign(async (_url: RequestInfo | URL, init?: RequestInit) => {
      requests.push(JSON.parse(String(init?.body)));
      return new Response(JSON.stringify({
        id: "mock", model: "mock/cache-test", created: 1, object: "chat.completion",
        choices: [{ index: 0, message: { role: "assistant", content: "OK" }, finish_reason: "stop" }],
        usage: { prompt_tokens: 100, completion_tokens: 1, total_tokens: 101 },
      }), { headers: { "content-type": "application/json" } });
    }, { preconnect: fetch.preconnect }),
  });
  for (const candidate of ["first candidate", "revised candidate"]) {
    await generateText({
      model: provider.chat("mock/cache-test"),
      messages: [cachedUserMessage("stable contract"), cachedUserMessage("English source"), plainUserMessage(candidate)],
    });
  }
  const [first, second] = requests.map((request) => request.messages);
  expect(first.slice(0, 2)).toEqual(second.slice(0, 2));
  expect(first[0].content[0].cache_control).toEqual({ type: "ephemeral" });
  expect(first[1].content[0].cache_control).toEqual({ type: "ephemeral" });
  expect(JSON.stringify(first[2])).not.toContain("cache_control");
  expect(first[2]).not.toEqual(second[2]);
});
