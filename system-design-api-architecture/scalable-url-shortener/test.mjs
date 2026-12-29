import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// The original destination wins, including at the expiry boundary.
const original = "https://example.org/first";
const links = [
  ["go", original, 5],
  ["go", "https://example.org/later", 10],
  ["bad", "invalid", 8],
];
assert.deepEqual(await run({ key: "go", links, now: 4 }), {
  result: 302,
  location: original,
  rejected: ["go", "bad"],
});
assert.deepEqual(await run({ key: "go", links, now: 5 }), {
  result: 410,
  location: null,
  rejected: ["go", "bad"],
});
assert.equal((await run({ key: "go", links: [], now: 0 })).result, 404);
