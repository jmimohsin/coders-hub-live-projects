import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The reader opens an extra note and counts blank searches. Enforce the read budget and reject empty terms.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), budget: 0, requireCitation: true });
assert.equal(check1.result, 0);
assert.deepEqual(check1.next, "Abstain");
assert.deepEqual(check1.reads, 0);
const check2 = await run({ ...structuredClone(base), term: "", budget: 3 });
assert.equal(check2.result, 0);
const check3 = await run({ ...structuredClone(base), term: "SOLAR", budget: 3, reviewed: true });
assert.equal(check3.result, 1);
assert.deepEqual(check3.reads, 3);
const check4 = await run({ ...structuredClone(base), budget: 3 });
assert.equal(check4.result, 2);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  term: "   ",
  budget: 2,
  requireCitation: true,
});
assert.deepEqual(boundaryCase.reads, 2);
assert.deepEqual(boundaryCase.citations, []);
assert.deepEqual(boundaryCase.next, "Abstain");
