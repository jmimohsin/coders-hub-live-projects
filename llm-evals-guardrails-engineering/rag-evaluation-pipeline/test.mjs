import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · One extra passage is retrieved and incorrect answers pass. Enforce top K and restore the exact-answer check.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), k: 0 });
assert.equal(check1.result, "Retrieval miss");
assert.deepEqual(check1.top, []);
const check2 = await run({ ...structuredClone(base), k: 2, cited: "a" });
assert.equal(check2.result, "Citation miss");
const check3 = await run({ ...structuredClone(base), k: 2, answer: "41" });
assert.equal(check3.result, "Wrong answer");
assert.deepEqual(check3.correct, false);
const check4 = await run({ ...structuredClone(base), k: 2 });
assert.equal(check4.result, "Pass");

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  k: 0,
  answer: "bad",
  cited: "bad",
});
assert.deepEqual(boundaryCase.result, "Retrieval miss");
assert.deepEqual(boundaryCase.top, []);
assert.deepEqual(boundaryCase.correct, false);
