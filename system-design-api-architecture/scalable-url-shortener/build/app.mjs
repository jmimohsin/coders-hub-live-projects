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
      server.listen(8787, "127.0.0.1", () => console.log("Visit http://127.0.0.1:8787/r/docs"));
      process.on("SIGINT", () => server.close(() => links.close()));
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
