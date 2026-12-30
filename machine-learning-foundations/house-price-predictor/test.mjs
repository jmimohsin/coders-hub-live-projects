import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The trend runs backwards and the residual sign is flipped. Restore the centered estimate and observed-minus-predicted error.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), train: [] });
assert.equal(check1.result, "No variation");
const check2 = await run({ ...structuredClone(base), size: 50 });
assert.equal(check2.result, 150);
assert.deepEqual(check2.extrapolated, false);
const check3 = await run({ ...structuredClone(base), size: 200 });
assert.equal(check3.result, 450);
assert.deepEqual(check3.extrapolated, true);
const check4 = await run({ ...structuredClone(base), age: 10, location: 5, observed: 305 });
assert.equal(check4.result, 285);
assert.deepEqual(check4.baseline, 300);
assert.deepEqual(check4.residual, 20);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), observed: 285 });
assert.deepEqual(boundaryCase.residual, -15);
