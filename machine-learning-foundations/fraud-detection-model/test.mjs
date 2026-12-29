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

// Decide from the full score even when two displayed values round to 0.50.
assert.deepEqual(await run({ records, threshold: 0 }), at);
assert.deepEqual(await run({ records, threshold: 1 }), {
  result: 0,
  falseAlarms: 0,
  misses: 1,
  scores: ["0.50", "0.50"],
});
const near = await run({
  records: [
    [1, 99, true],
    [1, 101, false],
  ],
  threshold: 0.5,
});
assert.deepEqual(near.scores, ["0.50", "0.50"]);
assert.deepEqual([near.result, near.misses, near.falseAlarms], [1, 1, 1]);
for (const threshold of [-0.01, 1.01, NaN])
  await assert.rejects(run({ records, threshold }), RangeError);
await assert.rejects(run({ records: [[1, 100, "false"]], threshold: 0.4 }), /boolean label/);
