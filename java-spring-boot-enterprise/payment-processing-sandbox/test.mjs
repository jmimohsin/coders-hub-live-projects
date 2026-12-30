import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Zero-value charges are accepted and retries are labelled as conflicts. Repair validation and receipt comparison.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), charges: [] });
assert.equal(check1.result, 0);
const check2 = await run({
  ...structuredClone(base),
  charges: [
    ["k", 0],
    ["k", 9],
    ["k", 9],
  ],
});
assert.equal(check2.result, 9);
assert.deepEqual(check2.events, ["Invalid", "Accepted", "Replay"]);
const check3 = await run({
  ...structuredClone(base),
  charges: [
    ["a", 1],
    ["a", 2],
  ],
});
assert.equal(check3.result, 1);
assert.deepEqual(check3.events, ["Accepted", "Conflict"]);
const check4 = await run({ ...structuredClone(base), charges: [["x", 1.5]] });
assert.equal(check4.result, 0);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  charges: [
    ["a", 0],
    ["a", 1],
    ["a", 1],
    ["a", 2],
  ],
});
assert.deepEqual(boundaryCase.events, ["Invalid", "Accepted", "Replay", "Conflict"]);
assert.deepEqual(boundaryCase.result, 1);

assert.equal(
  (
    await run({
      charges: [
        ["a", 1],
        ["b", 1],
      ],
    })
  ).result,
  2,
);
