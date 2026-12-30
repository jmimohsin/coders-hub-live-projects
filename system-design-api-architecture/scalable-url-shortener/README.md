# Scalable URL Shortener

**Full Project** · ~75 min · [More projects from this course](https://coders-hub.com/projects?course=system-design-api-architecture)

Build a SQLite link registry, run a local redirect server and count successful visits.

[Course](https://coders-hub.com/courses/system-design-api-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/system-design-api-architecture/projects/scalable-url-shortener)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/system-design-api-architecture/scalable-url-shortener
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `system-design-api-architecture/scalable-url-shortener`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Use Node.js 24 from the extracted project folder. Keep the `build` directory alongside `main.mjs` and `test.mjs`. No npm install or online account is needed.

```sh
node --test build/test.mjs
node build/app.mjs demo
```

The demo returns 302 and then 410. Only the first request increments hits.

### Try it yourself

Set PORT in your shell before starting the server to change the default port. Use the printed loopback address. Visit /r/docs?utm_source=email for a redirect and /r/lost for an unknown alias.

In another terminal run curl -i http://127.0.0.1:8787/r/docs without following redirects. Stop the server with Ctrl+C and run node build/app.mjs stats. Expect one hit. Repeat with a fresh alias for each run.

```sh
node build/app.mjs add https://example.org docs 600
node build/app.mjs serve
```

The demo is isolated. Regular commands keep local data in `.practice/`. Keep that directory out of Git. To start fresh, use a clean copy of the project.

### Follow the code

1. **Open a registry** in `build/store.mjs`. Compare an in-memory demo with the file shared across terminal runs. Find where the database file is created.
2. **Reserve an alias** in `build/links.mjs`. A primary key settles competing requests for the same alias. Try adding docs twice. The first target must survive.
3. **Serve a redirect** in `build/http.mjs`. Map a valid path to a status and Location header. The server never fetches the destination. Request a missing alias and expect 404.
4. **Record a visit** in `build/app.mjs`. Create a link before starting the server. Use stats in a second terminal. Check that an expired link returns 410 without another hit.
5. **Exercise the HTTP boundary** in `build/test.mjs`. Use a temporary port and manual redirects to keep tests local. A POST must leave the hit count unchanged.

### Deployment boundary

Keep this server on loopback. For a shared service, plan abuse reporting, destination restrictions, load testing and a shared store. This example uses one SQLite writer.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| docs | An alias has two destinations. The first mapping is still active. Which HTTP status applies? | **302** |
| old | A known alias has passed its expiry time. Which status applies? | **410** |
| lost | An alias was never registered. Which status applies? | **404** |

## How it works

1. **Link request** — Use an alias, HTTPS destination and expiry time.
2. **Validate target** — Parse the destination before storing it.
3. **Reserve code** — Preserve the first mapping when a later write collides.
4. **Resolve link** — Resolve against a supplied clock and distinguish expired and missing keys.

**Try a change.** Add a cache whose expiry never exceeds the link lifetime.

<details>
<summary>What protects aliases across servers?</summary>

**A unique database constraint** — Two processes can race to claim one name.

</details>

## Companion exercise

`server.mjs`

Run node server.mjs and open the printed loopback URL. Choose a sample alias to preview its HTTP status and target. Redirects stay in preview mode.

## Try one change

Resolve the same key one tick before expiry and at expiry. Compare the second response with a key that never existed.

[Read the documentation · MDN · HTTP 410 Gone](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/410)

## Before shipping

- [ ] Check destination protocols on creation and on redirect.
- [ ] Expire cached redirects no later than the link itself.

## Related lessons

- [Caching Strategies: Cache-Aside, Write-Through & CDN Edge](https://coders-hub.com/courses/system-design-api-architecture/caching-strategies-write-through-cache-aside-cdn)
- [Database Scaling: Read Replicas, Partitioning & Sharding](https://coders-hub.com/courses/system-design-api-architecture/database-scaling-sharding-replication-pooling)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
