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

// A bad first claim must not reserve the alias. An HTTPS target can still win.
const recovered = await run({
  key: "go",
  now: 0,
  links: [
    ["go", "http://example.org", 9],
    ["go", original, 2],
  ],
});
assert.equal(recovered.location, original);
assert.deepEqual(recovered.rejected, ["go"]);
assert.equal((await run({ key: "go", links, now: 11 })).location, null);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), now: 20 });
assert.deepEqual(boundaryCase.result, 410);

assert.equal((await run({ key: "none", links: [], now: 0 })).result, 404);
assert.equal((await run({ ...examples[0][1], now: 19 })).result, 302);
