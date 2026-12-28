import { createServer } from "node:http";
import { examples, run } from "./main.mjs";

const handler = async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  const after = Number(req.headers["last-event-id"] ?? url.searchParams.get("after") ?? 0);
  const input = { ...examples[0][1], after };
  res.writeHead(200, { "Content-Type": "text/event-stream", "Cache-Control": "no-store" });
  for (const seq of [...new Set(input.events.map((e) => e[0]))].sort((a, b) => a - b)) {
    const { messages } = await run({ ...input, events: input.events.filter((e) => e[0] === seq) });
    if (!messages.length) continue;
    res.write("id: " + seq + "\ndata: " + JSON.stringify(messages[0]) + "\n\n");
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  res.end();
};
let base;
const server = createServer((req, res) =>
  handler(req, res).catch(() => {
    res.statusCode = 400;
    res.end();
  }),
);
server.listen(0, "127.0.0.1", async () => {
  base = "http://127.0.0.1:" + server.address().port;
  console.log(base);
});
