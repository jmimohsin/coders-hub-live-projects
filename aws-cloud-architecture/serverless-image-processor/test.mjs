import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Odd grids lose their first row and the output reports height before width. Repair sampling and dimensions.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), pixels: [] });
assert.equal(check1.result, "Invalid grid");
const check2 = await run({ ...structuredClone(base), pixels: [[1, 2, 3]] });
assert.equal(check2.result, "2x1");
assert.deepEqual(check2.image, [[1, 3]]);
const check3 = await run({ ...structuredClone(base), key: "incoming/x.gif" });
assert.equal(check3.result, "Unsupported");
const check4 = await run({ ...structuredClone(base), key: "thumb/a.png" });
assert.equal(check4.result, "Skipped");
