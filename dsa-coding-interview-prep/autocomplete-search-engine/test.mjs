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

// An exact prefix can itself be a word. Ignore high-frequency unrelated terms.
const words = [
  ["car", 7],
  ["carpet", 9],
  ["cat", 100],
];
const search = (prefix, k) => run({ words, prefix, k });
assert.deepEqual((await search("Car", 2)).suggestions, [
  { word: "carpet", count: 9 },
  { word: "car", count: 7 },
]);
assert.equal((await search("carp", 9)).suggestions.length, 1);
assert.deepEqual(await search("cars", 1), { result: "No match", suggestions: [], depth: 4 });
assert.equal((await search("CA", 1)).result, "cat");
await assert.rejects(search("ca", 0), RangeError);
await assert.rejects(run({ prefix: "ca", words: [["cat", "3"]] }), /pairs/);
