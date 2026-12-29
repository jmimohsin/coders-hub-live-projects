import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The window counts a stale boundary and skips the present. Restore an open left edge and closed right edge.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), events: [] });
assert.equal(check1.result, 0);
const check2 = await run({
  ...structuredClone(base),
  events: [
    ["a", 0],
    ["b", 10],
    ["c", 11],
  ],
});
assert.equal(check2.result, 1);
assert.deepEqual(check2.ids, ["b"]);
const check3 = await run({
  ...structuredClone(base),
  events: [
    ["a", 10],
    ["a", 10],
  ],
});
assert.equal(check3.result, 1);
assert.deepEqual(check3.duplicates, 1);
