# Approval-Based Chat Bot

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=ai-agents-mcp-architecture)

Build a chat approval queue that invalidates consent when the recipient or message changes. No messages leave the demo.

[Course](https://coders-hub.com/courses/ai-agents-mcp-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/ai-agents-mcp-architecture/projects/approval-based-chat-bot)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/ai-agents-mcp-architecture/approval-based-chat-bot
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `ai-agents-mcp-architecture/approval-based-chat-bot`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Approved | The unused approval matches the recipient and message. Where does the draft go? | **Queued** |
| New recipient | The message is unchanged but the recipient is different. What happens? | **Review changes** |
| Reused | An exact approval has already been consumed. What is required? | **Needs approval** |

## How it works

1. **Draft request** — Show the exact recipient and body before approval.
2. **Review payload** — Represent the approved snapshot separately from the current draft.
3. **Match consent** — Compare both fields and reject a consumed authorization.
4. **Local outbox** — Only matching drafts enter the simulated outbox.

**Try a change.** Add an expiry time and log the exact payload a reviewer saw.

<details>
<summary>What should consume approval?</summary>

**One matching action** — A one-use approval limits unintended retries.

</details>

## Companion exercise

`assistant.mjs`

Optional local model exercise. Start Ollama separately with an installed model, then run node assistant.mjs followed by its model name and an optional example index starting at 0. Only sample text goes to the local model. The program prints a draft and never executes the reply.

## Try one change

Keep the recipient fixed and edit just the message. The old approval should no longer queue the draft.

[Read the documentation · OWASP · Transaction authorization](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html)

## Before shipping

- [ ] Store the exact approved recipient and message together.
- [ ] Consume each approval once, even when two workers race.

## Related lessons

- [Agent Security & Sandboxing (Least Privilege)](https://coders-hub.com/courses/ai-agents-mcp-architecture/agent-security-sandboxing-least-privilege)
- [Human-in-the-Loop (HITL) Protocols & Approval Flows](https://coders-hub.com/courses/ai-agents-mcp-architecture/human-in-the-loop-hitl-approval-flows)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
