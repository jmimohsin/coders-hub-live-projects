import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Invitations consume seats and remaining capacity becomes negative. Count active users and clamp available seats.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), limit: 0 });
assert.equal(check1.result, 0);
assert.deepEqual(check1.overage, 1);
const check2 = await run({ ...structuredClone(base), role: "Admin" });
assert.equal(check2.result, 1);
assert.deepEqual(check2.members, ["Jo"]);
const check3 = await run({ ...structuredClone(base), pageSize: 1, page: 2 });
assert.equal(check3.result, 1);
assert.deepEqual(check3.members, ["Ali"]);
const check4 = await run({ ...structuredClone(base), search: "Lin" });
assert.equal(check4.result, 1);
assert.deepEqual(check4.members, []);
assert.deepEqual(check4.page, 0);
