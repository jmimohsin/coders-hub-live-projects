import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Uppercase queries miss the trie and rare terms rank first. Normalize prefixes and restore descending frequency.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), prefix: "" });
assert.equal(check1.result, "No match");
const check2 = await run({ ...structuredClone(base), prefix: "CA", k: 1 });
assert.equal(check2.result, "cat");
assert.deepEqual(check2.suggestions, [{ word: "cat", count: 8 }]);
const check3 = await run({
  ...structuredClone(base),
  words: [
    ["cab", 1],
    ["cat", 1],
  ],
});
assert.equal(check3.result, "cab");
const check4 = await run({ ...structuredClone(base), words: [] });
assert.equal(check4.result, "No match");
