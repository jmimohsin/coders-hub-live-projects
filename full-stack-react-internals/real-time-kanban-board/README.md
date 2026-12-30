# Real-Time Kanban Board

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=full-stack-react-internals)

Apply live task movements to a Kanban board and ignore stale updates after reconnecting.

[Course](https://coders-hub.com/courses/full-stack-react-internals) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/full-stack-react-internals/projects/real-time-kanban-board)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/full-stack-react-internals/real-time-kanban-board
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `full-stack-react-internals/real-time-kanban-board`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Start | T1 moves from To do to Doing at revision one. Where is it now? | **Doing** |
| Late event | Done at revision two arrives before Doing at revision one. Which state wins? | **Done** |
| Other card | Only T2 moves. Where does the original T1 card remain? | **To do** |

## How it works

1. **Board state** — Index each task by a stable ID.
2. **Incoming move** — Read moves in arrival order, including duplicates.
3. **Check revision** — Only apply a revision newer than the stored card.
4. **Render columns** — Derive column contents from one current record per card.

**Try a change.** Use BroadcastChannel to deliver moves between two open tabs.

<details>
<summary>What should React use as the card key?</summary>

**Task ID** — A task can change position without changing identity.

</details>

## Companion exercise

`App.jsx`

In a React project with JSX support, put App.jsx and main.mjs together in src and render the default App component. Open two tabs on the same origin. Move a task in either tab to broadcast a revision. The sample uses in-memory updates and assumes a single writer at a time.

## Try one change

Move T1 twice. Replay the older version last and check whether the final column changes.

[Read the documentation · React · Updating arrays in state](https://react.dev/learn/updating-arrays-in-state)

## Before shipping

- [ ] Persist the last server revision per card.
- [ ] Test a rejected optimistic update during a reconnect.

## Related lessons

- [How React Updates the Screen with useState](https://coders-hub.com/courses/full-stack-react-internals/modern-javascript-typescript-react)
- [The Lifecycle of an Effect & Re-render Cycles](https://coders-hub.com/courses/full-stack-react-internals/lifecycle-effect-re-render-cycles)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
