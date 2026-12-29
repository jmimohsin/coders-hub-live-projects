import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · An exact context fit is rejected and the costliest eligible model wins. Restore inclusive limits and lowest cost.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), tokens: 2048, deadline: 150 });
assert.equal(check1.result, "Fast");
const check2 = await run({ ...structuredClone(base), tokens: 8192, deadline: 800 });
assert.equal(check2.result, "Long");
const check3 = await run({ ...structuredClone(base), tokens: 8193 });
assert.equal(check3.result, "No fit");
const check4 = await run({ ...structuredClone(base), deadline: 149 });
assert.equal(check4.result, "No fit");
