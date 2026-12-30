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

// Only in-window repeats count as duplicates, even when events arrive out of order.
const count = (events, width = 5) => run({ now: 10, width, events });
const events = [
  ["b", 10],
  ["a", 5],
  ["a", 6],
  ["b", 11],
  ["b", 9],
];
assert.deepEqual(await count(events), { result: 2, ids: ["b", "a"], duplicates: 1 });
assert.deepEqual(await count(events, 0), { result: 0, ids: [], duplicates: 0 });
assert.equal(
  (
    await count([
      ["a", 6],
      ["a", 6],
      ["a", 10],
    ])
  ).duplicates,
  2,
);
assert.equal(
  (
    await count([
      ["a", 5],
      ["a", 10],
    ])
  ).duplicates,
  0,
);
await assert.rejects(count([], -1), RangeError);
for (const rows of [[["", 9]], [["a", "9"]], [null]])
  await assert.rejects(count(rows), /timestamp/);
