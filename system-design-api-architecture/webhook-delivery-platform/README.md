# Webhook Delivery Platform

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=system-design-api-architecture)

Replay webhook delivery attempts and separate temporary failures from permanent errors.

[Course](https://coders-hub.com/courses/system-design-api-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/system-design-api-architecture/projects/webhook-delivery-platform)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/system-design-api-architecture/webhook-delivery-platform
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `system-design-api-architecture/webhook-delivery-platform`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Recovery | Two temporary failures precede a 204 response. Where does the event end up? | **Delivered** |
| Bad request | The first response is 400. What happens to this event? | **Rejected** |
| Exhausted | Three server failures exhaust the budget. Where does the event go? | **Dead letter** |

## How it works

1. **Queued event** — Carry one event ID across attempts.
2. **Delivery result** — Acknowledge a successful HTTP response once.
3. **Retry budget** — Retry rate limits and server errors with a bounded delay.
4. **Final queue** — Move exhausted deliveries aside for review.

**Try a change.** Add a retry-after delay and a dead-letter replay command.

<details>
<summary>Which key should a receiver deduplicate?</summary>

**Stable event ID** — The same event may arrive several times after a lost response.

</details>

## Companion exercise

`server.mjs`

Run node server.mjs and open the printed loopback URL. The sender posts to a loopback receiver that fails twice before accepting the event. Observe the retry delays.

## Try one change

Compare a 429 followed by a 200 with a 400 followed by a 200. Which sequence reaches the second attempt?

[Read the documentation · MDN · HTTP 429 Too Many Requests](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/429)

## Before shipping

- [ ] Keep the event ID stable across attempts.
- [ ] Replay an exhausted event against an idempotent receiver.

## Related lessons

- [Asynchronous Processing: Message Queues & Dead-Letter Queues](https://coders-hub.com/courses/system-design-api-architecture/asynchronous-processing-message-queues-workers)
- [Reliability & Resiliency: Rate Limiting & Circuit Breakers](https://coders-hub.com/courses/system-design-api-architecture/reliability-rate-limiting-circuit-breakers)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
