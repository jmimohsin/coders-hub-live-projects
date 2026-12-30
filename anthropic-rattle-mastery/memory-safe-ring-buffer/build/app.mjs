import { replay, sweep } from "./check.mjs";
const [cmd = "demo", slots = "2", ...ops] = process.argv.slice(2);
const n = Number(slots);
if (cmd === "trace")
  console.table(
    replay(
      n,
      ops.map((v) => (v === "pop" ? null : v)),
    ),
  );
else {
  if (cmd === "demo") console.table(replay(n, ["A", "B", null, "C", "D", null]));
  console.log(sweep(n, Number(ops[0] ?? 6)), "modeled traces passed");
}
