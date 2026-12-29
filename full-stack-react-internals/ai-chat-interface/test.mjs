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

// Identical chunks can be intentional. Stop at the first matching cancellation.
assert.deepEqual(
  await stream([
    [2, "ha"],
    [2, "ha"],
  ]),
  { result: "haha", cancelled: false },
);
assert.deepEqual(
  await stream([
    [2, "a"],
    [2, null],
    [2, null],
    [2, "late"],
  ]),
  { result: "a", cancelled: true },
);
assert.deepEqual(
  await stream([
    [3, "old"],
    [3, null],
  ]),
  { result: "Empty", cancelled: false },
);
assert.deepEqual(
  await stream([
    [2, ""],
    [2, "🙂"],
  ]),
  { result: "🙂", cancelled: false },
);
await assert.rejects(stream("not a list"), /event list/);
for (const event of [[2], ["2", "text"], [2, 42], null])
  await assert.rejects(stream([event]), /chunk/);
