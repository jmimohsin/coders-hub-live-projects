import test from "node:test";
import assert from "node:assert/strict";
import { registry } from "./links.mjs";
import { redirects } from "./http.mjs";
test("collision preserves original, expiry is exclusive", (t) => {
  const links = registry(true);
  t.after(links.close);
  links.create("https://example.org", "docs", 1, 0);
  assert.throws(() => links.create("https://example.net", "docs"), /taken/);
  assert.throws(() => links.create("file:///local"), /HTTPS/);
  assert.throws(() => links.create("https://example.org", "x", 0));
  assert.equal(links.visit("docs", 999).location, "https://example.org/");
  assert.equal(links.visit("docs", 1000).status, 410);
  assert.equal(links.list()[0].hits, 1);
});
test("loopback serves redirects without following them", async (t) => {
  const links = registry(true),
    server = redirects(links);
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  t.after(() => {
    server.close();
    links.close();
  });
  const url = "http://127.0.0.1:" + server.address().port + "/r/";
  const alias = links.create("https://example.org");
  links.create("https://example.org", "expired", 1, 0);
  for (const [key, status] of [
    [alias, 302],
    ["expired", 410],
    ["missing", 404],
  ]) {
    const head = await fetch(url + key + "?check=1", { method: "HEAD", redirect: "manual" });
    assert.equal(head.status, status);
    assert.equal(await head.text(), "");
  }
  assert.equal(
    links.list().reduce((sum, row) => sum + row.hits, 0),
    0,
  );
  const response = await fetch(url + alias + "?utm_source=email", { redirect: "manual" });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(response.headers.get("location"), "https://example.org/");
  assert.equal((await fetch(url + "unknown")).status, 404);
  assert.equal((await fetch(url + alias, { method: "POST" })).status, 405);
  assert.equal(links.list().find((row) => row.alias === alias).hits, 1);
});

import { open as openDatabase, transaction as runTransaction } from "./store.mjs";
test("automatic rollback preserves the original failure", () => {
  const db = openDatabase(true);
  const failure = new Error("original failure");
  try {
    assert.throws(
      () =>
        runTransaction(db, () => {
          db.exec("ROLLBACK");
          throw failure;
        }),
      (error) => error === failure,
    );
    assert.equal(
      runTransaction(db, () => 42),
      42,
    );
  } finally {
    db.close();
  }
});
