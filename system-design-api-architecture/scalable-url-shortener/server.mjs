import { createServer } from "node:http";
import { examples, run } from "./main.mjs";

const handler = async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  const alias = url.searchParams.get("key") ?? "docs";
  const outcome = await run({ ...examples[0][1], key: alias });
  res.end(JSON.stringify(outcome) + "\nTry ?key=docs, ?key=old or ?key=lost");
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
