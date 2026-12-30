import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join, dirname } from "node:path";
import { reply } from "./stream.mjs";
export function chatServer(assets, html) {
  return createServer((req, res) => {
    res.setHeader("Cache-Control", "no-store");
    if (req.method !== "GET" && req.method !== "HEAD") {
      res.writeHead(405, { Allow: "GET, HEAD" });
      return res.end();
    }
    const path = (req.url ?? "/").split("?", 1)[0];
    const script = assets.get(path);
    res.writeHead(script || path === "/" ? 200 : 404, {
      "Content-Type": script ? "text/javascript" : "text/html; charset=utf-8",
    });
    if (req.method === "HEAD") return res.end();
    res.end(script ?? (path === "/" ? html : "Missing"));
  });
}
if (process.argv[2] === "serve") {
  const moduleUrl = import.meta.url;
  const resolve = createRequire(moduleUrl).resolve;
  const assets = new Map(
    ["/chat.mjs", "/stream.mjs"].map((name) => [
      name,
      readFileSync(new URL("." + name, moduleUrl)),
    ]),
  );
  try {
    for (const lib of ["react", "react-dom"])
      assets.set(
        "/" + lib,
        readFileSync(join(dirname(resolve(lib)), "umd", lib + ".production.min.js")),
      );
  } catch {
    console.error(
      "Install the React 18 browser builds from the project folder with npm install --prefix build --no-save --ignore-scripts react@18.3.1 react-dom@18.3.1",
    );
    process.exit(1);
  }
  const html = `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Stream lab</title>
 <style>
 :root{color-scheme:light dark;--canvas:#f5f8fc;--card:#fff;--ink:#19283e;--muted:#465c75;--line:#c9d8ec;--action:#075cd9;--signal:#067562}
 @media(prefers-color-scheme:dark){:root{--canvas:#091321;--card:#101f32;--ink:#ecf4ff;--muted:#b2c6df;--line:#2d4868;--action:#77b5ff;--signal:#54dbc0}}
 *{box-sizing:border-box}
 body{max-width:48rem;margin:5vh auto;padding:1rem;background:var(--canvas);color:var(--ink);font:1rem/1.55 system-ui;overflow-wrap:anywhere}
 body:before{content:"Coders Hub   /   Chat interface";color:var(--action);font-weight:650;white-space:pre-wrap}
 h1{font-size:clamp(1.75rem,5vw,2.4rem);line-height:1.15;letter-spacing:-.035em;margin:.65rem 0}
 p{color:var(--muted)}
 article,details,form,ul{background:var(--card);border:1px solid var(--line);border-radius:1rem;padding:1rem;margin:1rem 0;box-shadow:0 3px 10px #14284a08}
 b,strong,small,[role=status],h2{color:var(--signal);font-weight:650}
 h2{font-size:1.2rem;margin:.6rem 0}
 meter{width:100%;height:1.35rem;accent-color:var(--signal)}
 meter::-webkit-meter-bar{background:var(--line);border:0}
 meter::-webkit-meter-optimum-value{background:var(--signal)}
 :focus-visible{outline:3px solid var(--action);outline-offset:3px}
 form{display:flex;flex-wrap:wrap;gap:.6rem}
 input,button{font:inherit;padding:.55rem .9rem;border-radius:.65rem;border:1px solid var(--line)}
 input{min-width:0;flex:1 1 14rem;color:var(--ink);background:var(--canvas)}
 button{font-weight:600;cursor:pointer;color:var(--action);background:var(--card)}
 button:first-of-type{background:var(--action);color:var(--canvas)}
 button:disabled{cursor:default;opacity:.55}
 article{border-left:4px solid var(--action)}
 article p{color:var(--ink)}
 </style>
 <div id="chat"></div><script src="/react"></script><script src="/react-dom"></script><script type="module" src="/chat.mjs"></script>`;
  const server = chatServer(assets, html);
  const port = Number(process.env.PORT ?? 8788);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    console.error("Choose a PORT between 1 and 65535.");

    process.exitCode = 1;
  } else {
    server.once("error", (error) => {
      console.error(
        error.code === "EADDRINUSE"
          ? "Port " + port + " is in use. Set PORT to a free port."
          : error.message,
      );

      process.exitCode = 1;
    });
    server.listen(port, "127.0.0.1", () => console.log("Open http://127.0.0.1:" + port + "/"));
    let stopping = false;
    function stop() {
      if (stopping) return;
      stopping = true;
      server.close(() => {});
    }
    process.once("SIGINT", stop);
    process.once("SIGTERM", stop);
  }
} else if (process.argv[1] && fileURLToPath(import.meta.url) === resolvePath(process.argv[1]))
  console.log(reply("cache"));

import { fileURLToPath } from "node:url";
import { resolve as resolvePath } from "node:path";
