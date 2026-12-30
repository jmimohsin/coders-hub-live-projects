import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Unicode is counted by string length and exact-limit files are refused. Restore the UTF-8 count and inclusive limit.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), text: "🌳", limit: 4 });
assert.equal(check1.result, "Quarantine");
assert.deepEqual(check1.bytes, 4);
assert.deepEqual(check1.public, false);
const check2 = await run({ ...structuredClone(base), text: "🌳", limit: 3 });
assert.equal(check2.result, "Too large");
const check3 = await run({ ...structuredClone(base), name: "../a.txt" });
assert.equal(check3.result, "Rejected");
const check4 = await run({ ...structuredClone(base), text: "a\u0000b" });
assert.equal(check4.result, "Rejected");

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  name: "invoice.pdf.txt",
  text: "🙂",
  limit: 4,
});
assert.deepEqual(boundaryCase.bytes, 4);
assert.deepEqual(boundaryCase.result, "Rejected");
assert.deepEqual(boundaryCase.public, false);
