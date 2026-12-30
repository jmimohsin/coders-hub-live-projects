import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Popping skips a slot and full buffers accept an extra item. Fix the read position and capacity guard.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), ops: [] });
assert.equal(check1.result, "Empty");
assert.deepEqual(check1.size, 0);
const check2 = await run({ ...structuredClone(base), capacity: 1, ops: ["X", "Y", null, "Z"] });
assert.equal(check2.result, "Z");
assert.deepEqual(check2.head, 0);
const check3 = await run({ ...structuredClone(base), ops: [null, "A", "B", null, "C"] });
assert.equal(check3.result, "BC");
assert.deepEqual(check3.head, 1);
assert.deepEqual(check3.slots, ["C", "B"]);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  capacity: 1,
  ops: ["A", "B", null, "C"],
});
assert.deepEqual(boundaryCase.slots, ["C"]);
assert.deepEqual(boundaryCase.size, 1);
assert.deepEqual(boundaryCase.head, 0);
