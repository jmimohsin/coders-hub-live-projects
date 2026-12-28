import { createServer } from "node:http";
import { examples, run } from "./main.mjs";
import { createHmac, timingSafeEqual, randomBytes } from "node:crypto";
const key = randomBytes(32),
  seen = new Set();
const mac = (stamp, body) =>
  createHmac("sha256", key)
    .update(stamp + ".")
    .update(body)
    .digest();
const handler = async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  if (req.method !== "POST") {
    res.end("See terminal for the signed loopback test.");
    return;
  }
  const stamp = req.headers["x-time"];
  const signature = Buffer.from(req.headers["x-signature"] ?? "", "hex");
  const parts = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 4096) {
      res.writeHead(413);
      res.end();
      return;
    }
    parts.push(chunk);
  }
  const raw = Buffer.concat(parts);
  if (
    !/^\d{10}$/.test(stamp) ||
    Math.abs(Date.now() / 1000 - Number(stamp)) > 300 ||
    signature.length !== 32 ||
    !timingSafeEqual(signature, mac(stamp, raw))
  ) {
    res.writeHead(403);
    res.end();
    return;
  }
  const { id } = JSON.parse(raw.toString());
  if (typeof id !== "string" || !id) {
    res.writeHead(400);
    res.end();
    return;
  }
  res.end(seen.has(id) ? "Duplicate" : "Accepted");
  seen.add(id);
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
  const body = JSON.stringify({ id: "e7" }),
    stamp = String(Math.floor(Date.now() / 1000));
  for (let n = 0; n < 2; n++) {
    const reply = await fetch(base, {
      method: "POST",
      body,
      headers: { "x-time": stamp, "x-signature": mac(stamp, body).toString("hex") },
    });
    console.log(await reply.text());
  }
});
