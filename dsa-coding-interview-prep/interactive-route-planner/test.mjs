import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The planner visits the slowest route first and ignores elapsed time. Prioritize the lowest total and accumulate edge costs.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), roads: [] });
assert.equal(check1.result, "Unreachable");
const check2 = await run({ ...structuredClone(base), roads: [["A", "C", -1]] });
assert.equal(check2.result, "Invalid cost");
const check3 = await run({ ...structuredClone(base), end: "A" });
assert.equal(check3.result, 0);
const check4 = await run({
  ...structuredClone(base),
  roads: [
    ["A", "B", 0],
    ["B", "A", 0],
    ["B", "C", 2],
  ],
});
assert.equal(check4.result, 2);
assert.deepEqual(check4.path, ["A", "B", "C"]);
