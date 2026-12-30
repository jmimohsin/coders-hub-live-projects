import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The draft runs with too few steps and a zero-unit quote slips through. Restore the budget and quantity checks.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), steps: 0 });
assert.equal(check1.result, "Budget exhausted");
assert.deepEqual(check1.trace, []);
const check2 = await run({ ...structuredClone(base), offline: true });
assert.equal(check2.result, "Tool unavailable");
const check3 = await run({ ...structuredClone(base), offline: true, fallback: true, steps: 3 });
assert.equal(check3.result, "Budget exhausted");
const check4 = await run({ ...structuredClone(base), offline: true, fallback: true, steps: 4 });
assert.equal(check4.result, 450);
assert.deepEqual(check4.trace, ["lookup", "local catalog", "multiply", "draft"]);
const check5 = await run({ ...structuredClone(base), qty: 0 });
assert.equal(check5.result, "Invalid quantity");

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  steps: 3,
  offline: true,
  fallback: true,
});
assert.deepEqual(boundaryCase.result, "Budget exhausted");
assert.deepEqual(boundaryCase.trace, ["lookup", "local catalog", "multiply"]);
