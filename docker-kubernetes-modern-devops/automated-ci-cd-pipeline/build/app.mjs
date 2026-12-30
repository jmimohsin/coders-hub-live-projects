import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pipeline } from "./pipeline.mjs";
const [command = "demo", value] = process.argv.slice(2);
const demo = command === "demo";
const dir = demo ? mkdtempSync(join(tmpdir(), "release-")) : ".practice";
const release = pipeline(dir);
function check(html) {
  const tests = spawnSync(
    process.execPath,
    [fileURLToPath(new URL("../test.mjs", import.meta.url))],
    { stdio: "inherit" },
  );
  return tests.status === 0 && html.startsWith("<!doctype html>") && html.includes("<h1>Running ");
}
try {
  if (demo) {
    for (const v of ["v1", "v2"]) console.log(release.deploy(release.stage(v, check)), v);
    console.log(release.rollback());
  } else if (command === "stage")
    console.log(
      "Review .practice/candidate.html and approve this ID:",
      release.stage(value, check),
    );
  else if (command === "deploy") console.log(release.deploy(value));
  else if (command === "rollback") console.log(release.rollback());
  else throw Error("Choose stage, deploy or rollback");
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
} finally {
  if (demo) rmSync(dir, { recursive: true, force: true });
}
