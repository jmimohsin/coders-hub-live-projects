import { createHash } from "node:crypto";
export const identity = (html) => createHash("sha256").update(html).digest("hex");
export function render(version) {
  if (!/^[a-zA-Z0-9._-]{1,40}$/.test(version ?? "")) throw Error("Supply a simple release label");
  return (
    '<!doctype html><html lang="en"><meta charset="utf-8"><title>Release ' +
    version +
    "</title><main><h1>Running " +
    version +
    "</h1></main></html>"
  );
}
