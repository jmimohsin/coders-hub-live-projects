import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Repeated words count once. Splitting a page must preserve the page number.
const handbook = { pages: ["", "One two three four five six"], question: "FIVE five six" };
assert.deepEqual(await run({ ...handbook, chunkWords: 2 }), {
  result: "Page 2",
  quote: "five six",
  matches: 2,
});
assert.equal((await run({ pages: [], question: "policy" })).result, "No evidence");
assert.equal((await run({ ...handbook, question: "a ?" })).result, "No evidence");
assert.equal((await run({ pages: ["same", "same"], question: "same" })).result, "Page 1");
