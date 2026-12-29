import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Expiry fires a second early and unknown routes return success. Restore a 300-second session and correct routing.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), age: 299, session: "demo-b" });
assert.equal(check1.result, 200);
const check2 = await run({ ...structuredClone(base), age: 300, session: "demo-b" });
assert.equal(check2.result, 401);
const check3 = await run({ ...structuredClone(base), path: "/other", session: "demo-a" });
assert.equal(check3.result, 404);
const check4 = await run({ ...structuredClone(base), session: "demo-a" });
assert.equal(check4.result, 403);
