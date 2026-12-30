import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Reconnects re-send the cursor event and reverse the inbox. Restore strict ordering after the saved cursor.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), events: [] });
assert.equal(check1.result, 0);
assert.deepEqual(check1.cursor, 0);
const check2 = await run({ ...structuredClone(base), after: 1, email: true, push: true });
assert.equal(check2.result, 1);
assert.deepEqual(check2.deliveries, ["Email #3", "Push #3"]);
const check3 = await run({ ...structuredClone(base), user: "Ali" });
assert.equal(check3.result, 1);
assert.deepEqual(check3.messages, ["Sent"]);
const check4 = await run({ ...structuredClone(base), after: 0 });
assert.equal(check4.result, 2);
assert.deepEqual(check4.messages, ["Paid", "Ready"]);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), after: 999 });
assert.deepEqual(boundaryCase.deliveries, []);
assert.deepEqual(boundaryCase.result, 0);
