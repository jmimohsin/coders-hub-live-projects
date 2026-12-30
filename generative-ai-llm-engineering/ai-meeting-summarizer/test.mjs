import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Tasks with times lose their colons and the missing-owner count is inverted. Preserve the task and count only unassigned work.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), transcript: "" });
assert.equal(check1.result, "0 unassigned");
const check2 = await run({ ...structuredClone(base), transcript: "Action: Lee: Start 09:00" });
assert.equal(check2.result, "0 unassigned");
assert.deepEqual(check2.tasks, [{ owner: "Lee", task: "Start 09:00" }]);
const check3 = await run({ ...structuredClone(base), transcript: "Action: : Read\nDecision: Go" });
assert.equal(check3.result, "1 unassigned");
assert.deepEqual(check3.decisions, ["Go"]);

// Empty tags should not create phantom work. Colons inside a task survive.
const notes = async (transcript) => run({ transcript });
assert.deepEqual(await notes("  Decision: \r\n Action: Jo: \r\nAction: "), {
  result: "0 unassigned",
  decisions: [],
  tasks: [],
});
assert.deepEqual((await notes("Action: Ask finance")).tasks, [{ owner: "", task: "Ask finance" }]);
assert.deepEqual((await notes("  Action: Li: review: 12:30  ")).tasks, [
  { owner: "Li", task: "review: 12:30" },
]);
assert.deepEqual((await notes("Decision: Launch\r\nDecision: Notify")).decisions, [
  "Launch",
  "Notify",
]);
await assert.rejects(notes(["Action: Call"]), /transcript/);
