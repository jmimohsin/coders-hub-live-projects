# Scalable URL Shortener

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=system-design-api-architecture)

Build a short-link registry with collision handling and expiring redirects.

[Course](https://coders-hub.com/courses/system-design-api-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/system-design-api-architecture/projects/scalable-url-shortener)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/system-design-api-architecture/scalable-url-shortener
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `system-design-api-architecture/scalable-url-shortener`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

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
