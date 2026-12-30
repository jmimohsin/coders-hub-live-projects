import { train } from "./model.mjs";
import { evaluate } from "./metrics.mjs";
import { readFileSync } from "node:fs";
const rows = Array.from({ length: 120 }, (_, i) => {
  const amount = (i * 137) % 810,
    attempts = ((i * 13) % 47) % 7;
  return { amount, attempts, label: Number(amount + attempts * 115 > 880 !== (i % 13 === 0)) };
});
const score = train(rows.slice(0, 80));
const heldOut = rows.slice(80).map((row) => ({ ...row, score: score(row) }));
const [cmd, arg] = process.argv.slice(2);
if (cmd === "score") {
  const input = JSON.parse(readFileSync(arg, "utf8"));
  console.table(
    input.map(({ amount, attempts }) => ({ amount, attempts, risk: score({ amount, attempts }) })),
  );
} else
  console.table(
    (cmd === "threshold" ? [Number(arg)] : [0.2, 0.5, 0.8]).map((t) => evaluate(heldOut, t)),
  );
