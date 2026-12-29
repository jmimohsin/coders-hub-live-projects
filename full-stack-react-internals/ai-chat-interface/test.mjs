import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// An old cancellation must not kill the active reply. An active one must stop it.
const stream = (events) => run({ request: 2, events });
assert.deepEqual(await stream([]), { result: "Empty", cancelled: false });
assert.deepEqual(
  await stream([
    [1, null],
    [2, "OK"],
  ]),
  { result: "OK", cancelled: false },
);
assert.deepEqual(
  await stream([
    [2, null],
    [2, "late"],
  ]),
  { result: "Empty", cancelled: true },
);
assert.deepEqual(
  await stream([
    [1, "old"],
    [2, "a"],
    [2, "b"],
  ]),
  {
    result: "ab",
    cancelled: false,
  },
);
