import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Age zero raises an issue and duplicate IDs are missed. Restore the lower bound and duplicate check.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), rows: [] });
assert.equal(check1.result, 0);
assert.deepEqual(check1.gate, "No data");
const check2 = await run({
  ...structuredClone(base),
  rows: [
    ["a", 0],
    ["a", 1],
  ],
});
assert.equal(check2.result, 1);
assert.deepEqual(check2.gate, "Alert");
const check3 = await run({
  ...structuredClone(base),
  rows: [
    ["a", null],
    ["b", "7"],
  ],
  tolerance: 2,
});
assert.equal(check3.result, 2);
assert.deepEqual(check3.gate, "Pass");

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  rows: [
    ["id", 0],
    ["id", 1.5],
  ],
  tolerance: 1,
});
assert.deepEqual(boundaryCase.gate, "Pass");
assert.deepEqual(boundaryCase.accepted, 1);
assert.deepEqual(boundaryCase.issues, [{ id: "id", reasons: ["key", "age"] }]);
