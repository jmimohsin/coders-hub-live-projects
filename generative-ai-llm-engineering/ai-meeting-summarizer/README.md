# AI Meeting Summarizer

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=generative-ai-llm-engineering)

Turn a tagged meeting transcript into decisions and assigned tasks. Flag unowned work before sharing the minutes.

[Course](https://coders-hub.com/courses/generative-ai-llm-engineering) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/generative-ai-llm-engineering/projects/ai-meeting-summarizer)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/generative-ai-llm-engineering/ai-meeting-summarizer
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `generative-ai-llm-engineering/ai-meeting-summarizer`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Sprint review | Mia owns the notes but nobody owns translations. How many tasks need review? | **1 unassigned** |
| Assigned | Lee owns a task containing a time with a colon. How many tasks lack an owner? | **0 unassigned** |
| Loose ends | Two actions have no names. How many tasks need an owner? | **2 unassigned** |

## How it works

1. **Transcript** — Read one spoken note per row. Keep its original wording.
2. **Find decisions** — Use explicit labels to avoid treating a proposal as a decision.
3. **Assign owners** — Split each action at the first colon and preserve the rest of the task.
4. **Review minutes** — Count missing owners so a reviewer can resolve them before publication.

**Try a change.** Preserve each note’s line number and export a reviewable Markdown checklist.

<details>
<summary>What should a reviewer check against the transcript?</summary>

**Who agreed to each task** — A fluent summary can assign the right task to the wrong person.

</details>

## Companion exercise

`assistant.mjs`

Compare a decision with an action that has no owner. Does the draft invent an assignee? Optional local model exercise. Start Ollama separately with an installed model, then run node assistant.mjs followed by its model name and an optional example index starting at 0. Only sample text goes to the local model. The program prints a draft and never executes the reply.

## Try one change

Remove the owner from one action item but leave the decision intact. Which part of the summary needs review?

[Read the documentation · Ollama · Structured outputs](https://docs.ollama.com/capabilities/structured-outputs)

## Before shipping

- [ ] Review unresolved names with the meeting host.
- [ ] Compare decisions with the original notes before sharing.

## Related lessons

- [Prompt Engineering & Structured Output](https://coders-hub.com/courses/generative-ai-llm-engineering/prompt-engineering-structured-output)
- [Reducing Hallucinations & Evaluating Answers](https://coders-hub.com/courses/generative-ai-llm-engineering/reducing-hallucinations-evaluating-answers)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
