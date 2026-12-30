import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · A valid grant expires one second early and the link can last only 30 seconds. Restore the zero boundary and five-minute ceiling.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), now: 899 });
assert.equal(check1.result, "Allowed");
assert.deepEqual(check1.seconds, 1);
const check2 = await run({ ...structuredClone(base), now: 900 });
assert.equal(check2.result, "Expired");
const check3 = await run({ ...structuredClone(base), now: 0 });
assert.equal(check3.result, "Allowed");
assert.deepEqual(check3.seconds, 300);
const check4 = await run({
  ...structuredClone(base),
  grant: { reader: "Ada", expires: 900, key: "shared/x" },
});
assert.equal(check4.result, "Denied");

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), now: 899 });
assert.deepEqual(boundaryCase.seconds, 1);
assert.deepEqual(boundaryCase.result, "Allowed");
assert.deepEqual(boundaryCase.object, "private/report.pdf");

assert.equal((await run({ ...examples[0][1], now: 900 })).result, "Expired");
