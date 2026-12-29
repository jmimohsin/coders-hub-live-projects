# Real-Time Notification Service

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=system-design-api-architecture)

Replay missed notifications after reconnecting and collapse duplicate deliveries.

[Course](https://coders-hub.com/courses/system-design-api-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/system-design-api-architecture/projects/real-time-notification-service)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/system-design-api-architecture/real-time-notification-service
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `system-design-api-architecture/real-time-notification-service`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| New client | Jo has sequence numbers 1, 3 and a duplicate 3. How many messages arrive on first connection? | **2** |
| Reconnect | After acknowledging 1, how many distinct messages remain at 3? | **1** |
| Caught up | The cursor is 3 and the newest available sequence is 3. How many are replayed? | **0** |

## How it works

1. **Event stream** — Each user has a monotonic sequence of events.
2. **Select inbox** — Only retain messages addressed to the current inbox.
3. **Resume cursor** — Replay from the last acknowledged sequence in increasing order.
4. **Deliver updates** — Use the sequence as a deduplication key before displaying messages.

**Try a change.** Connect two tabs with BroadcastChannel and replay missed events.

<details>
<summary>When should the client persist its cursor?</summary>

**After applying the update** — An early acknowledgement can skip work on reconnect.

</details>

## Companion exercise

`server.mjs`

Run node server.mjs and open the printed loopback URL. The server streams ordered notifications as server-sent events, closing after the last message.

## Try one change

Set the reconnect cursor to the sequence of an existing notification. Replay that event twice and check which messages still appear.

[Read the documentation · MDN · Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)

## Before shipping

- [ ] Persist a cursor per recipient after delivery.
- [ ] Test reconnects with duplicate and out-of-order events.

## Related lessons

- [Real-Time Protocols: Polling vs. SSE vs. WebSockets](https://coders-hub.com/courses/system-design-api-architecture/real-time-protocols-polling-sse-websockets)
- [Asynchronous Processing: Message Queues & Dead-Letter Queues](https://coders-hub.com/courses/system-design-api-architecture/asynchronous-processing-message-queues-workers)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
