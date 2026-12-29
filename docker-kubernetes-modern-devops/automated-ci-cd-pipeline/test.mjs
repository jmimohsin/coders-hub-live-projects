import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Passing an old revision never authorizes this build.
const candidate = { build: "a", tested: "a", approved: "a", passed: true };
for (const change of [{ passed: false }, { tested: "b" }, { tested: "b", approved: "b" }]) {
  assert.deepEqual(await run({ ...candidate, ...change }), { result: "Blocked" });
}
assert.deepEqual(await run({ ...candidate, approved: null }), { result: "Await approval" });
assert.deepEqual(await run(candidate), { result: "Promote", artifact: "a" });
