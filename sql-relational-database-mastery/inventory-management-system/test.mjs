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

// A retry with a changed quantity must not consume the remaining stock.
assert.deepEqual(await run({ stock: 0, requests: [["a", 1]] }), { result: 0, log: ["rejected"] });
assert.deepEqual(
  await reserve([
    ["a", 1],
    ["a", 3],
    ["b", 3],
  ]),
  { result: 0, log: ["reserved", "duplicate", "reserved"] },
);
assert.deepEqual(await reserve([["", 1], [" ", 1], null, ["b", 4]]), {
  result: 0,
  log: ["rejected", "rejected", "rejected", "reserved"],
});
await assert.rejects(run({ stock: -1, requests: [] }), RangeError);
await assert.rejects(run({ stock: 4, requests: "a" }), /array/);
