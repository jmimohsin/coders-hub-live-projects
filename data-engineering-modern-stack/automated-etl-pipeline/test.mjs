import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Amounts with spaces get rejected and accepted amounts are stored as tenths. Restore trimming and scaling to cents.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), rows: [] });
assert.equal(check1.result, 0);
const check2 = await run({
  ...structuredClone(base),
  rows: [
    ["a", "0.01"],
    ["a", " 2.30 "],
  ],
});
assert.equal(check2.result, 230);
assert.deepEqual(check2.records, 1);
const check3 = await run({ ...structuredClone(base), rows: [["a", "1.234"]], atomic: true });
assert.equal(check3.result, "Rolled back");
const check4 = await run({
  ...structuredClone(base),
  rows: [
    ["", "3"],
    ["x", "1"],
  ],
});
assert.equal(check4.result, 100);
assert.deepEqual(check4.rejects, [""]);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  rows: [
    ["r", "1.10"],
    ["r", "2"],
    ["b", "2.001"],
  ],
});
assert.deepEqual(boundaryCase.records, 1);
assert.deepEqual(boundaryCase.rejects, ["b"]);
assert.deepEqual(boundaryCase.result, 200);
