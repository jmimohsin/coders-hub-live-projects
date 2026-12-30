import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Improvements count as regressions and a 500 ms response fails. Count only newly failing pairs and accept the exact limit.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), cases: [] });
assert.equal(check1.result, "Blocked");
const check2 = await run({ ...structuredClone(base), safe: false, allowed: 1 });
assert.equal(check2.result, "Blocked");
const check3 = await run({ ...structuredClone(base), cases: [[true, false]], allowed: 1 });
assert.equal(check3.result, "Ship");
assert.deepEqual(check3.regressions, 1);
const check4 = await run({ ...structuredClone(base), ms: 501 });
assert.equal(check4.result, "Too slow");

// A safety veto overrides any regression budget. Improvements never erase losses.
const paired = {
  cases: [
    [true, false],
    [false, true],
    [false, false],
  ],
  safe: true,
  ms: 500,
};
assert.deepEqual(await run(paired), { result: "Regression", regressions: 1, ms: 500 });
assert.equal((await run({ ...paired, allowed: 1 })).result, "Ship");
assert.equal((await run({ ...paired, allowed: 1, ms: 501 })).result, "Too slow");
assert.equal((await run({ ...paired, allowed: 9, safe: false })).result, "Blocked");
for (const change of [
  { safe: "false" },
  { allowed: 0.5 },
  { ms: NaN },
  { ms: -1 },
  { cases: [[true]] },
  { cases: [[false, 1]] },
  { cases: null },
]) {
  assert.deepEqual(await run({ ...paired, ...change }), { result: "Blocked" });
}
