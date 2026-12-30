import { createServer } from "node:http";
export function redirects(links) {
  return createServer((req, res) => {
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" });
      return res.end();
    }
    const match = /^\/r\/([a-zA-Z0-9_-]{1,40})$/.exec((req.url ?? "/").split("?", 1)[0]);
    try {
      const { status, location } = match
        ? links.visit(match[1], Date.now(), req.method === "GET")
        : { status: 404 };
      res.writeHead(status, location ? { Location: location } : {});
      res.end(status === 410 ? "Expired" : status === 404 ? "Unknown alias" : "Redirecting");
    } catch {
      res.writeHead(503);
      res.end("Registry unavailable");
    }
  });
}
