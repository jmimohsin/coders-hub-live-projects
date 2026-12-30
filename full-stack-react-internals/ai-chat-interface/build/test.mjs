import test from "node:test";
import assert from "node:assert/strict";
import { player, reply } from "./stream.mjs";
test("late callbacks cannot overwrite a new reply", () => {
  const jobs = [],
    s = player(
      (fn) => jobs.push(fn),
      () => {},
    );
  let output = "";
  s.play("old", (v) => (output += v));
  s.play("new reply", (v) => (output += v));
  while (jobs.length) jobs.shift()();
  assert.equal(output, "new reply");
});
test("stop mid stream preserves partial output", () => {
  const jobs = [],
    s = player(
      (fn) => jobs.push(fn),
      () => {},
    ),
    chunks = [];
  s.play("one two", (v, done) => chunks.push([v, done]));
  jobs.shift()();
  s.stop();
  jobs.shift()();
  assert.deepEqual(chunks, [["one ", false]]);
  assert.match(reply("RETRY"), /transient/);
  assert.match(reply("unknown"), /offline/);
});
