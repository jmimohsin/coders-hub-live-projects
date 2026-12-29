# AI Chat Interface

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=full-stack-react-internals)

Assemble a streaming chat reply from recorded token events. Stop cancelled requests from writing into the next conversation.

[Course](https://coders-hub.com/courses/full-stack-react-internals) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/full-stack-react-internals/projects/ai-chat-interface)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/full-stack-react-internals/ai-chat-interface
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `full-stack-react-internals/ai-chat-interface`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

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
