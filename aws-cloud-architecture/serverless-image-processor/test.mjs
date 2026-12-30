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

// The output must not start another invocation. Keep the final odd row.
const tiny = await run({ key: "incoming/leaf.JPG", pixels: [[0], [128], [255]] });
assert.deepEqual(tiny, { result: "1x2", key: "thumb/leaf.JPG", image: [[0], [255]] });
assert.deepEqual(await run({ key: tiny.key, pixels: tiny.image }), { result: "Skipped" });
assert.equal((await run({ ...base, key: "incoming/file.png.txt" })).result, "Unsupported");
assert.equal((await run({ ...base, key: null })).result, "Skipped");
for (const pixels of [null, [null], [[]], [[0], [1, 2]], [[256]], [[0.5]], [[-1]], ["1"]]) {
  assert.deepEqual(await run({ ...base, pixels }), { result: "Invalid grid" });
}
