import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// A hit refreshes recency. A zero-slot cache cannot produce a hit.
const trace = (capacity, keys) => run({ capacity, keys });
assert.deepEqual(await trace(2, []), { result: 0, oldestFirst: [], evicted: [] });
assert.deepEqual(await trace(2, ["a", "b", "a", "c"]), {
  result: 1,
  oldestFirst: ["a", "c"],
  evicted: ["b"],
});
assert.deepEqual(await trace(0, ["a", "a"]), {
  result: 0,
  oldestFirst: [],
  evicted: ["a", "a"],
});
assert.deepEqual(await trace(1, ["a", "a"]), {
  result: 1,
  oldestFirst: ["a"],
  evicted: [],
});
