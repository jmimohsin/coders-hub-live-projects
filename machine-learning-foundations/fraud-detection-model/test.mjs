import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// A score of exactly 0.5 is included. Changing the label only affects evaluation.
const records = [
  [1, 100, true],
  [1, 100, false],
];
const at = await run({ records, threshold: 0.5 });
assert.deepEqual(at, { result: 2, falseAlarms: 1, misses: 0, scores: ["0.50", "0.50"] });
const above = await run({ records, threshold: 0.51 });
assert.equal(above.misses, 1);
assert.equal(above.falseAlarms, 0);
assert.equal((await run({ records: [], threshold: 0.5 })).result, 0);
