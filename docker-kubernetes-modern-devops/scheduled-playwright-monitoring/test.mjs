import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · One failure raises an alarm and a successful check leaves the incident open. Restore the two-check rule and recovery.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), passes: [] });
assert.equal(check1.result, "Quiet");
const check2 = await run({
  ...structuredClone(base),
  passes: [false, false],
  retry: true,
  recoversAt: 0,
});
assert.equal(check2.result, "Quiet");
const check3 = await run({ ...structuredClone(base), passes: [true, true], selectorBroken: true });
assert.equal(check3.result, "Incident");
const check4 = await run({ ...structuredClone(base), passes: [false, false, true] });
assert.equal(check4.result, "Recovered");
assert.deepEqual(check4.alerts, ["trace-1.zip", "Recovered"]);

// Each incident has a single opening trace and at most one recovery.
const monitor = (passes) => run({ passes });
assert.deepEqual(await monitor([false, true, false]), { result: "Quiet", alerts: [] });
assert.deepEqual(await monitor([false, false, false, false]), {
  result: "Incident",
  alerts: ["trace-1.zip"],
});
assert.deepEqual((await monitor([false, false, true, true, false, false, true])).alerts, [
  "trace-1.zip",
  "Recovered",
  "trace-5.zip",
  "Recovered",
]);
assert.equal(
  (await run({ passes: [false, false], retry: true, recoversAt: 1, selectorBroken: true })).result,
  "Incident",
);
for (const passes of [null, "false", [false, "true"]])
  await assert.rejects(monitor(passes), /boolean/);
