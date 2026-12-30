import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { evaluate } from "./score.mjs";
import { render } from "./dashboard.mjs";
const cases = [
  { id: "a", segment: "Math", expected: "4", baseline: "5", candidate: "4" },
  { id: "b", segment: "Cities", expected: "Rome", baseline: "Rome", candidate: "Milan" },
];
const [cmd, file, target = "80"] = process.argv.slice(2);
if (cmd === "sample") writeFileSync("answers.json", JSON.stringify(cases, null, 2), { flag: "wx" });
else {
  const result = evaluate(
    cmd === "check" ? JSON.parse(readFileSync(file, "utf8")) : cases,
    Number(target),
  );
  mkdirSync(".practice", { recursive: true });
  writeFileSync(".practice/answers.html", render(result));
  console.log(result.gate, ".practice/answers.html");
  if (cmd === "check" && result.gate === "Review") process.exitCode = 2;
}
