import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · The receiver rejects the inclusive time boundary and reports character counts. Correct both diagnostics without changing the signature check.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), now: 400 });
assert.equal(check1.result, "Verified");
const check2 = await run({ ...structuredClone(base), now: -201 });
assert.equal(check2.result, "Expired");
const check3 = await run({ ...structuredClone(base), body: "é", received: "é" });
assert.equal(check3.result, "Verified");
assert.deepEqual(check3.bytes, 2);
const check4 = await run({ ...structuredClone(base), received: "{ }" });
assert.equal(check4.result, "Rejected");
