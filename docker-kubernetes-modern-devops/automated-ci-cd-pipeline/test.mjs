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

// Even matching IDs cannot promote an unnamed artifact or a failed build.
assert.deepEqual(await run({ ...candidate, approved: "previous" }), { result: "Await approval" });
assert.deepEqual(await run({ ...candidate, passed: false }), { result: "Blocked" });
assert.deepEqual(await run({ ...candidate, passed: "false" }), { result: "Blocked" });
assert.deepEqual(await run({}), { result: "Blocked" });
for (const id of ["", "   ", null, undefined]) {
  assert.deepEqual(await run({ build: id, tested: id, approved: id, passed: true }), {
    result: "Blocked",
  });
}

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  build: " ",
  approved: " ",
  tested: " ",
});
assert.deepEqual(boundaryCase.result, "Blocked");
