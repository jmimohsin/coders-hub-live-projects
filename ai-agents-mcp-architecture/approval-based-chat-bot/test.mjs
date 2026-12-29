import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Approval covers one exact draft and cannot be replayed.
const draft = { to: "Jo", text: "Ready" };
const request = { draft, approved: { ...draft }, used: false };
assert.deepEqual(await run(request), { result: "Queued", outbox: [draft] });
for (const change of [{ text: "Changed" }, { to: "Lin" }]) {
  assert.deepEqual(await run({ ...request, draft: { ...draft, ...change } }), {
    result: "Review changes",
  });
}
assert.deepEqual(await run({ ...request, used: true }), { result: "Needs approval" });
assert.deepEqual(await run({ ...request, approved: null }), { result: "Needs approval" });

// Two matching but incomplete snapshots are never proof of consent.
const denied = { result: "Needs approval" };
assert.deepEqual(await run({}), denied);
assert.deepEqual(await run({ draft, approved: draft }), denied);
assert.deepEqual(await run({ ...request, used: "false" }), denied);
for (const incomplete of [
  {},
  { to: "Jo" },
  { to: " ", text: "Hi" },
  { to: "Jo", text: " " },
  null,
]) {
  assert.deepEqual(await run({ draft: incomplete, approved: incomplete, used: false }), denied);
}
assert.deepEqual(await run({ ...request, draft: { ...draft, text: "Ready " } }), {
  result: "Review changes",
});
assert.deepEqual(await run({ ...request, used: true, draft: { ...draft, to: "Kai" } }), denied);
