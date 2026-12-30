import { readFileSync } from "node:fs";
import { replay } from "./trace.mjs";
const [cmd, arg, path] = process.argv.slice(2);
const keys = path
  ? readFileSync(path, "utf8").trim().split(/\s+/).filter(Boolean)
  : ["A", "B", "A", "C", "B", "C"];
const limit = cmd === "trace" ? Number(arg) : 2;
if (keys.length <= 200 && limit <= 100) console.table(replay(keys, limit, true).steps);
console.table(
  [...new Set([0, 1, limit, Math.min(limit + 1, 10000)])].map((n) => {
    const { steps, ...metrics } = replay(keys, n);
    return metrics;
  }),
);
