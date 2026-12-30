import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Paid cancellations skip refunds and rejected actions are recorded as accepted. Repair the transition and audit entry.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), actions: [] });
assert.equal(check1.result, "New");
const check2 = await run({ ...structuredClone(base), actions: ["ship"] });
assert.equal(check2.result, "New");
assert.deepEqual(check2.history, [{ action: "ship", accepted: false }]);
const check3 = await run({ ...structuredClone(base), actions: ["pay", "cancel", "cancel"] });
assert.equal(check3.result, "Refund due");
const check4 = await run({ ...structuredClone(base), actions: ["cancel", "ship"] });
assert.equal(check4.result, "Cancelled");

// A duplicate payment is ignored. A later valid shipment still goes through.
const replay = (actions) => run({ actions });
const shipped = await replay(["ship", "pay", "pay", "ship", "cancel"]);
assert.equal(shipped.result, "Shipped");
assert.deepEqual(
  shipped.history.map((e) => e.accepted),
  [false, true, false, true, false],
);
assert.equal((await replay(["cancel", "pay"])).result, "Cancelled");
assert.equal((await replay(["pay", "cancel", "ship"])).result, "Refund due");
assert.deepEqual((await replay(["other"])).history, [{ action: "other", accepted: false }]);
for (const actions of ["pay", [["pay"]], null])
  await assert.rejects(replay(actions), /order actions/);
