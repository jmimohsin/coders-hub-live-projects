# AI Chat Interface

**Full Project** · ~60 min · [More projects from this course](https://coders-hub.com/projects?course=full-stack-react-internals)

Build a React chat interface with cancellable streaming, turn history and offline replies.

[Course](https://coders-hub.com/courses/full-stack-react-internals) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/full-stack-react-internals/projects/ai-chat-interface)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/full-stack-react-internals/ai-chat-interface
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `full-stack-react-internals/ai-chat-interface`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

**One-time setup** · `npm install --prefix build --no-save --ignore-scripts react@18.3.1 react-dom@18.3.1`

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. Install the listed dependencies once from this folder.

```sh
npm install --prefix build --no-save --ignore-scripts react@18.3.1 react-dom@18.3.1
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

The demo prints a recorded explanation of a cache.

### Try it yourself

Set PORT in your shell before starting the server to change the default port. Use the printed loopback address.

Open http://127.0.0.1:8788 and send the sample prompt. Stop midway and ask about retry. Check the earlier turn stays stopped. Use Ctrl+C to close the server.

```sh
node build/app.mjs serve
```

### Follow the code

1. **Local server** in `build/app.mjs`. Serve the page and React from a fixed asset list. Open the page without a CDN.
2. **Reply selection** in `build/stream.mjs`. Pick a recorded answer from the prompt. Unknown topics get an offline explanation.
3. **React view** in `build/chat.mjs`. Render each question and partial reply as one turn. Send two messages before the first finishes.
4. **Cancellation** in `build/stream.mjs`. Invalidate the old timer before scheduling another reply. A late callback must leave the latest answer intact.
5. **Race tests** in `build/test.mjs`. Run the callbacks in a controlled order. No word from an old turn reaches the new turn.

### Deployment boundary

The UI uses recorded text. No inference or remote chat service is involved. The loopback server serves only the bundled assets.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Stream | A stream emits “Hello” followed by “ there”. What text appears? | **Hello there** |
| Cancel | The stream emits “Hi”, cancellation and then “!”. What remains? | **Hi** |
| Stale turn | Only a previous request sends a chunk. What appears for the active turn? | **Empty** |

## How it works

1. **Chat turn** — Keep a unique request ID for each turn.
2. **Read chunks** — Each event contains its request ID and a text chunk.
3. **Filter stream** — Ignore late chunks and stop on the cancellation marker.
4. **Display reply** — Join the surviving text without inserting spaces between tokens.

**Try a change.** Add retry with a fresh ID while preserving the previous user message.

<details>
<summary>What should happen on unmount?</summary>

**Cancel the active request** — An effect cleanup prevents obsolete work from updating the view.

</details>

## Companion exercise

`App.jsx`

In a React project with JSX support, put App.jsx and main.mjs together in src and render the default App component. Start and cancel a recorded stream, then begin another turn. The delay simulates token arrival without an AI service.

## Try one change

Insert a late chunk from the previous request, then cancel the current one. Identify the last chunk that should remain visible.

[Read the documentation · MDN · AbortController](https://developer.mozilla.org/en-US/docs/Web/API/AbortController)

## Before shipping

- [ ] Cancel a slow request and retry before its final chunk arrives.
- [ ] Check that retries cannot duplicate a submitted message.

## Related lessons

- [The Lifecycle of an Effect & Re-render Cycles](https://coders-hub.com/courses/full-stack-react-internals/lifecycle-effect-re-render-cycles)
- [Data Fetching, Race Conditions & Custom Hooks](https://coders-hub.com/courses/full-stack-react-internals/data-fetching-race-conditions-custom-hooks)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
