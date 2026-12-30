import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { extract } from "./extract.mjs";
import { warehouse } from "./warehouse.mjs";
const source = [
  { id: "a", amount: "2.45" },
  { id: "b", amount: "3" },
  { id: "c", amount: "oops" },
]
  .map((row) => JSON.stringify(row))
  .join("\n");
const [cmd = "demo", path, mode] = process.argv.slice(2);
if (cmd === "sample") writeFileSync("sales.jsonl", source, { flag: "wx" });
else {
  const demo = cmd === "demo";
  if (!demo && (cmd !== "load" || !["partial", "atomic"].includes(mode)))
    throw Error("Use load FILE partial or load FILE atomic");
  const batch = extract(demo ? source : readFileSync(path, "utf8"));
  if (!demo) {
    mkdirSync(".practice", { recursive: true });
    writeFileSync(".practice/rejects.json", JSON.stringify(batch.rejects, null, 2));
  }
  const store = warehouse(demo ? undefined : ".practice/sales.sqlite");
  try {
    const result = store.load(batch, mode === "atomic");
    console.log(result, batch.rejects);
    if (result.state === "Rejected") process.exitCode = 2;
  } finally {
    store.close();
  }
}
