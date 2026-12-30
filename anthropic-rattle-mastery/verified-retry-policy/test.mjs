import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The checker skips 255 and uses the ceiling as a floor. Test the full byte range and cap each delay.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), wrap: true, cap: 510, wait: 255 });
assert.equal(check1.result, 128);
assert.deepEqual(check1.violations, 128);
assert.deepEqual(check1.wide, 510);
assert.deepEqual(check1.byte, 254);
const check2 = await run({ ...structuredClone(base), wrap: true, cap: 0 });
assert.equal(check2.result, "Pass");
const check3 = await run({ ...structuredClone(base), wrap: false, cap: 510, wait: 255 });
assert.equal(check3.result, "Pass");
assert.deepEqual(check3.selected, 510);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  cap: 510,
  wait: 255,
  wrap: false,
});
assert.deepEqual(boundaryCase.selected, 510);
assert.deepEqual(boundaryCase.byte, 254);
assert.deepEqual(boundaryCase.violations, 0);
