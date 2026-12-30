import { registry } from "./links.mjs";
import { redirects } from "./http.mjs";
const [command = "demo", target, alias, ttl] = process.argv.slice(2);
const links = registry(command === "demo");
try {
  switch (command) {
    case "demo":
      links.create("https://example.org", "docs", 10, 0);
      console.log(links.visit("docs", 1), links.visit("docs", 10000));
      console.table(links.list());
      break;
    case "add":
      console.log("/r/" + links.create(target, alias, ttl === undefined ? 600 : Number(ttl)));
      break;
    case "stats":
      console.table(links.list());
      break;
    case "serve": {
      const server = redirects(links);

      const port = Number(process.env.PORT ?? 8787);
      if (!Number.isInteger(port) || port < 1 || port > 65535) {
        console.error("Choose a PORT between 1 and 65535.");
        links.close();
        process.exitCode = 1;
      } else {
        server.once("error", (error) => {
          console.error(
            error.code === "EADDRINUSE"
              ? "Port " + port + " is in use. Set PORT to a free port."
              : error.message,
          );
          links.close();
          process.exitCode = 1;
        });
        server.listen(port, "127.0.0.1", () =>
          console.log("Open http://127.0.0.1:" + port + "/r/docs"),
        );
        let stopping = false;
        function stop() {
          if (stopping) return;
          stopping = true;
          server.close(() => {
            links.close();
          });
        }
        process.once("SIGINT", stop);
        process.once("SIGTERM", stop);
      }
      break;
    }
    default:
      throw Error("Choose demo, add, stats or serve");
  }
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  if (command !== "serve") links.close();
}
