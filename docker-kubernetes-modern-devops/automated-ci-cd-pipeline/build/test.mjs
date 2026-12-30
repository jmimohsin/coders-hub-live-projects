import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pipeline } from "./pipeline.mjs";
function setup(t) {
  const folder = mkdtempSync(join(tmpdir(), "ci-test-"));
  t.after(() => rmSync(folder, { recursive: true, force: true }));
  return { file: (name) => join(folder, name), ...pipeline(folder) };
}
test("review the exact tested bytes", (t) => {
  const p = setup(t);
  assert.throws(() => p.stage("../v", () => true));
  assert.throws(() => p.stage("v1", () => false), /failed/);
  const id = p.stage("v1", () => true);
  assert.throws(() => p.deploy("old"), /mismatch/);
  writeFileSync(p.file("candidate.html"), "changed");
  assert.throws(() => p.deploy(id), /mismatch/);
});
test("rollback survives a repeated deploy", (t) => {
  const p = setup(t);
  assert.throws(p.rollback, /No previous/);
  const one = p.stage("v1", () => true);
  p.deploy(one);
  const two = p.stage("v2", () => true);
  assert.throws(() => p.deploy(one));
  p.deploy(two);
  assert.equal(p.deploy(two), "Already live");
  assert.match(readFileSync(p.file("index.html"), "utf8"), /v2/);
  p.rollback();
  assert.match(readFileSync(p.file("index.html"), "utf8"), /v1/);
});

test("boundary cases for automated-ci-cd-pipeline", async (t) => {
  const p = setup(t);
  assert.throws(() => p.stage("", () => true));
});
