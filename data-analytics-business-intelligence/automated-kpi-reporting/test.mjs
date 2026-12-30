import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · A one-day-old report is stale too soon and meeting the goal is treated as a miss.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), hoursOld: 24 });
assert.equal(check1.result, "On target");
const check2 = await run({ ...structuredClone(base), hoursOld: 25 });
assert.equal(check2.result, "Stale");
const check3 = await run({ ...structuredClone(base), daily: [] });
assert.equal(check3.result, "Incomplete");
const check4 = await run({ ...structuredClone(base), daily: [0, 0, 0, 0, 0, 0, 0] });
assert.equal(check4.result, "Below target");
assert.deepEqual(check4.gap, -20);

// Zero signups are valid data. Missing days and rejected counts are not.
const week = Array(7).fill(0);
assert.deepEqual(await run({ daily: week, goal: 0 }), {
  result: "On target",
  gap: 0,
  report: "0 signups against 0",
});
assert.equal((await run({ ...base, hoursOld: 24.01 })).result, "Stale");
assert.equal((await run({ ...base, goal: 21 })).gap, -1);
assert.equal((await run({ ...base, goal: -1 })).result, "Incomplete");
for (const daily of [
  null,
  "1234567",
  week.slice(1),
  [...week, 0],
  Array(7),
  [...week.slice(1), -1],
  [...week.slice(1), 0.5],
]) {
  assert.deepEqual(await run({ ...base, daily }), { result: "Incomplete" });
}
