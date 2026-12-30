import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { summarize } from "./week.mjs";
import { render } from "./report.mjs";
const [command, path] = process.argv.slice(2);
const sample = {
  start: "2026-01-05",
  updated: new Date().toISOString(),
  goal: 20,
  rows: [2, 3, 1, 5, 3, 2, 4].map((count, i) => [
    "2026-01-" + String(i + 5).padStart(2, "0"),
    count,
  ]),
};
if (command === "sample")
  writeFileSync("week.json", JSON.stringify(sample, null, 2), { flag: "wx" });
else {
  const data = command === "publish" ? JSON.parse(readFileSync(path, "utf8")) : sample;
  const summary = await summarize(data);
  mkdirSync(".practice", { recursive: true });
  const file = ".practice/week-" + data.start + ".html";
  writeFileSync(file, render(summary));
  console.log(summary.result, file);
  if (summary.gap === undefined) process.exitCode = 2;
}
