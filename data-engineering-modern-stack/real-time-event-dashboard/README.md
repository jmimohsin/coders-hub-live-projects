# Real-Time Event Dashboard

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=data-engineering-modern-stack)

Count distinct events inside a live time window. Compare late arrivals with duplicates.

[Course](https://coders-hub.com/courses/data-engineering-modern-stack) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/data-engineering-modern-stack/projects/real-time-event-dashboard)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/data-engineering-modern-stack/real-time-event-dashboard
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `data-engineering-modern-stack/real-time-event-dashboard`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Second 10 | Events arrive at 1, 5, 5 and 11. The two at 5 share an ID. How many distinct events fall in (0, 10]? | **2** |
| Second 15 | Events arrive at 1, 5, 5 and 11 seconds. How many remain in (5, 15]? | **1** |
| Second 21 | How many events remain in (11, 21] when the last one happened at 11? | **0** |

## How it works

1. **Event log** — Use event IDs and event timestamps measured in seconds.
2. **Window bounds** — Include the current second and exclude the left endpoint.
3. **Deduplicate** — Discard duplicates within the window by ID.
4. **Live count** — Expose the retained IDs alongside the headline count.

**Try a change.** Add a grace period for late events and report revisions.

<details>
<summary>Which timestamp locates a delayed purchase in its original window?</summary>

**Event time** — Arrival order can differ from the order of events.

</details>

## Companion exercise

`report.mjs`

Follow an event across the window boundary and check whether a duplicate changes the count. Run node report.mjs to produce a local HTML comparison of all Real-Time Event Dashboard scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Place one event exactly at the left edge of the window and one at the current time. Which boundary is included?

[Read the documentation · MDN · Set](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set)

## Before shipping

- [ ] Record event time separately from ingestion time.
- [ ] Test a replay that straddles consecutive windows.

## Related lessons

- [Batch vs. Streaming: When Does Your Data Arrive?](https://coders-hub.com/courses/data-engineering-modern-stack/data-ingestion-batch-vs-streaming)
- [Message Brokers & Event Streams: Kafka & RabbitMQ](https://coders-hub.com/courses/data-engineering-modern-stack/message-brokers-event-streams-kafka-rabbitmq)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
