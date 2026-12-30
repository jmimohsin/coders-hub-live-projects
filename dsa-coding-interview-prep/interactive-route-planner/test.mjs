import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The planner visits the slowest route first and ignores elapsed time. Prioritize the lowest total and accumulate edge costs.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), roads: [] });
assert.equal(check1.result, "Unreachable");
const check2 = await run({ ...structuredClone(base), roads: [["A", "C", -1]] });
assert.equal(check2.result, "Invalid cost");
const check3 = await run({ ...structuredClone(base), end: "A" });
assert.equal(check3.result, 0);
const check4 = await run({
  ...structuredClone(base),
  roads: [
    ["A", "B", 0],
    ["B", "A", 0],
    ["B", "C", 2],
  ],
});
assert.equal(check4.result, 2);
assert.deepEqual(check4.path, ["A", "B", "C"]);

// A cheaper parallel road may improve a path already waiting in the queue.
// Queue history may change with road order. Compare the destination and cost separately.
const path = async (roads) => {
  const { visits, ...route } = await run({ start: "A", end: "C", roads });
  return route;
};
const roads = [
  ["A", "B", 8],
  ["A", "B", 1],
  ["B", "C", 2],
  ["A", "C", 7],
];
assert.deepEqual(await path(roads), { result: 3, path: ["A", "B", "C"] });
assert.deepEqual(await path([...roads].reverse()), await path(roads));
assert.deepEqual(await path([["C", "A", 1]]), { result: "Unreachable" });
assert.deepEqual(
  await path([
    ["A", "A", 0],
    ["A", "C", 0],
  ]),
  { result: 0, path: ["A", "C"] },
);
for (const invalid of [null, [null], [["A", "C"]], [["A", "C", Infinity]], [["A", "C", "1"]]]) {
  assert.deepEqual(await path(invalid), { result: "Invalid cost" });
}

const trace = await run(base);
assert.deepEqual(trace.visits.map(([id, cost]) => [id, cost]), [["A", 0], ["B", 2], ["C", 5]]);
assert.deepEqual(trace.visits[1][2], ["C"]);
