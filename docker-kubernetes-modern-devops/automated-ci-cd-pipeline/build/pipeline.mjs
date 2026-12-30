import { identity, render } from "./artifact.mjs";
import { existsSync, readFileSync, writeFileSync, mkdirSync, renameSync } from "node:fs";
import { join } from "node:path";
export function pipeline(directory) {
  mkdirSync(directory, { recursive: true });
  const file = (name) => join(directory, name);
  const read = (name) => readFileSync(file(name), "utf8");
  function replace(name, content) {
    writeFileSync(file(name + ".tmp"), content);
    renameSync(file(name + ".tmp"), file(name));
  }
  function stage(version, check) {
    const html = render(version);
    if (!check(html)) throw Error("Tests failed");
    const id = identity(html);
    replace("candidate.html", html);
    replace("tested.txt", id);
    return id;
  }
  function deploy(approved) {
    const html = read("candidate.html");
    if (identity(html) !== read("tested.txt") || identity(html) !== approved)
      throw Error("Approval or artifact mismatch");
    if (existsSync(file("index.html"))) {
      const current = read("index.html");
      if (current === html) return "Already live";
      replace("previous.html", current);
      replace("previous.txt", identity(current));
    }
    replace("index.html", html);
    return "Deployed";
  }
  function rollback() {
    if (!existsSync(file("previous.html"))) throw Error("No previous release");
    const previous = read("previous.html");
    if (identity(previous) !== read("previous.txt")) throw Error("Previous artifact changed");
    replace("index.html", previous);
    return "Rolled back";
  }
  return { stage, deploy, rollback };
}
