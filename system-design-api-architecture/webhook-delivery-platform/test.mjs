import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · HTTP 429 stops delivery and retry waits never grow. Repair the retry rule and exponential delay.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), statuses: [] });
assert.equal(check1.result, "Retry pending");
assert.deepEqual(check1.delays, []);
const check2 = await run({ ...structuredClone(base), statuses: [429, 503, 200], baseDelay: 3 });
assert.equal(check2.result, "Delivered");
assert.deepEqual(check2.delays, [3, 6]);
const check3 = await run({
  ...structuredClone(base),
  statuses: [500, 503, 500],
  deadLetter: false,
});
assert.equal(check3.result, "Exhausted");
const check4 = await run({ ...structuredClone(base), statuses: [300] });
assert.equal(check4.result, "Rejected");

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  statuses: [503, 429, 500, 200],
  baseDelay: 3,
});
assert.deepEqual(boundaryCase.result, "Dead letter");
assert.deepEqual(boundaryCase.delays, [3, 6]);
assert.deepEqual(boundaryCase.event, "e7");
