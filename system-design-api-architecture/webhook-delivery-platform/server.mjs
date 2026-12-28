import { createServer } from "node:http";
import { examples, run } from "./main.mjs";

const handler = async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (req.method === "POST" && url.pathname === "/receive") {
    req.resume();
    res.writeHead(Number(req.headers["x-attempt"]) < 3 ? 503 : 204);
    res.end();
    return;
  }
  if (url.pathname !== "/") {
    res.writeHead(404);
    res.end();
    return;
  }
  const statuses = [];
  for (let attempt = 1; attempt <= 3; attempt++) {
    const response = await fetch(base + "/receive", {
      method: "POST",
      headers: { "x-attempt": String(attempt) },
      body: "e7",
    });
    statuses.push(response.status);
    const outcome = await run({ event: "e7", statuses });
    res.write(JSON.stringify(outcome) + "\n");
    if (outcome.result !== "Retry pending") break;
    await new Promise((done) => setTimeout(done, outcome.delays.at(-1) * 1000));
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
