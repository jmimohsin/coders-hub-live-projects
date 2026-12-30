import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Whitespace changes the score and one high rating masks a low one. Normalize labels and gate on the weakest measure.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), rows: [] });
assert.equal(check1.result, "Unscored");
assert.deepEqual(check1.gate, "No cases");
const check2 = await run({ ...structuredClone(base), clarity: 50, target: 50 });
assert.equal(check2.result, "50%");
assert.deepEqual(check2.gate, "Pass");
const check3 = await run({
  ...structuredClone(base),
  rows: [["a", " Rome", "ROME"]],
  coverage: 40,
});
assert.equal(check3.result, "100%");
assert.deepEqual(check3.gate, "Review");

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), rows: [] });
assert.deepEqual(boundaryCase.result, "Unscored");
assert.deepEqual(boundaryCase.gate, "No cases");

assert.equal(
  (
    await run({
      rows: [
        ["x", "A", "a"],
        ["y", "x", "z"],
        ["y", "z", "z"],
      ],
    })
  ).result,
  "67%",
);
