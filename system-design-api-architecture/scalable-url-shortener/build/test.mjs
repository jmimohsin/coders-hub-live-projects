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
  const response = await fetch(url + alias + "?utm_source=email", { redirect: "manual" });
  assert.equal(response.status, 302);
  assert.equal(response.headers.get("content-type"), "text/plain; charset=utf-8");
  assert.equal(response.headers.get("location"), "https://example.org/");
  assert.equal((await fetch(url + "unknown")).status, 404);
  assert.equal((await fetch(url + alias, { method: "POST" })).status, 405);
  assert.equal(links.list()[0].hits, 1);
});
