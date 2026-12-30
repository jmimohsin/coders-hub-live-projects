import { createServer } from "node:http";
export function redirects(links) {
  return createServer((req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "GET") {
      res.writeHead(405, { Allow: "GET" });
      return res.end();
    }
    const match = /^\/r\/([a-zA-Z0-9_-]{1,40})$/.exec(req.url.split("?", 1)[0]);
    try {
      const { status, location } = match ? links.visit(match[1]) : { status: 404 };
      res.writeHead(status, location ? { Location: location } : {});
      res.end(status === 410 ? "Expired" : status === 404 ? "Unknown alias" : "Redirecting");
    } catch {
      res.writeHead(503);
      res.end("Registry unavailable");
    }
  });
}
