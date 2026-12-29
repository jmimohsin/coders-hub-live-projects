import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Only successful reservations consume an ID. Rejections can be retried.
const reserve = (requests) => run({ stock: 4, requests });
assert.deepEqual(await reserve([]), { result: 4, log: [] });
assert.deepEqual(
  await reserve([
    ["a", 5],
    ["a", 4],
    ["a", 4],
  ]),
  {
    result: 0,
    log: ["rejected", "reserved", "duplicate"],
  },
);
assert.deepEqual(
  await reserve([
    ["a", 3],
    ["b", 3],
  ]),
  {
    result: 1,
    log: ["reserved", "rejected"],
  },
);
for (const qty of [-1, 0, 1.5, NaN]) assert.equal((await reserve([["a", qty]])).result, 4);
