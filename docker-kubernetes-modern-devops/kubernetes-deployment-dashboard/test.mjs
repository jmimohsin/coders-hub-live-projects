import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · A stale controller reports completion and unavailable replicas count as ready. Check generation and availability.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), paused: true });
assert.equal(check1.result, "Paused");
const check2 = await run({ ...structuredClone(base), generation: 4 });
assert.equal(check2.result, "Pending");
const check3 = await run({ ...structuredClone(base), spec: { replicas: 4 } });
assert.equal(check3.result, "Rolling");
const check4 = await run({
  ...structuredClone(base),
  status: { observedGeneration: 3, updatedReplicas: 3, replicas: 3, availableReplicas: 2 },
});
assert.equal(check4.result, "Rolling");
