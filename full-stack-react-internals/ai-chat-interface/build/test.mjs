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

import { chatServer } from "./app.mjs";
test("serve the local UI without caching or accepting writes", async (t) => {
  const server = chatServer(new Map([["/chat.mjs", "js"]]), "home");
  await new Promise((resolve, reject) =>
    server.once("error", reject).listen(0, "127.0.0.1", resolve),
  );
  t.after(() => server.close());
  const get = (path, method = "GET") =>
    fetch("http://127.0.0.1:" + server.address().port + path, { method });
  const page = await get("/?mode=test");
  assert.equal(page.status, 200);
  assert.equal(page.headers.get("cache-control"), "no-store");
  assert.equal(await page.text(), "home");
  assert.equal(await (await get("/chat.mjs?v=1")).text(), "js");
  assert.equal(await (await get("/", "HEAD")).text(), "");
  assert.equal((await get("/404")).status, 404);
  const post = await get("/", "POST");
  assert.equal(post.status, 405);
  assert.equal(post.headers.get("allow"), "GET, HEAD");
});
