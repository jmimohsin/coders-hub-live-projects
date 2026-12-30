# Personal Research Agent

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=ai-agents-mcp-architecture)

Build a research agent that follows a local reading list, stops at a tool budget and cites each matching note.

[Course](https://coders-hub.com/courses/ai-agents-mcp-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/ai-agents-mcp-architecture/projects/personal-research-agent)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/ai-agents-mcp-architecture/personal-research-agent
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `ai-agents-mcp-architecture/personal-research-agent`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Budget 1 | The first note covers wind. How many solar citations fit in a one-read budget? | **0** |
| Budget 2 | The second note is about solar panels. How many solar citations are found after two reads? | **1** |
| Budget 3 | The third note also covers solar. How many solar citations after three reads? | **2** |

## How it works

1. **Question** — Use a focused term and a small collection of named sources.
2. **Read notes** — Read at most the allowed number of documents.
3. **Check evidence** — Keep matching excerpts with their original source IDs.
4. **Cited findings** — Report the cost in reads alongside the evidence.

**Try a change.** Add a second search tool and deduplicate repeated citations.

<details>
<summary>What belongs beside each quote?</summary>

**A retrievable source ID** — A reader must be able to check the passage independently.

</details>

## Companion exercise

`assistant.mjs`

Compare the cited notes with the notes the agent actually opened under its reading budget. Optional local model exercise. Start Ollama separately with an installed model, then run node assistant.mjs followed by its model name and an optional example index starting at 0. Only sample text goes to the local model. The program prints a draft and never executes the reply.

## Try one change

Cut the tool budget to one. Check that every citation still refers to a page the agent actually read.

[Read the documentation · MDN · Limiting the reading list with Array.slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice)

## Before shipping

- [ ] Review the source behind each citation.
- [ ] Record abstentions alongside answers when evidence runs out.

## Related lessons

- [Tools, Resources, and Prompts: The Three MCP Pillars](https://coders-hub.com/courses/ai-agents-mcp-architecture/tools-resources-prompts-three-mcp-pillars)
- [Agent Memory Architecture (Context Compaction & State)](https://coders-hub.com/courses/ai-agents-mcp-architecture/agent-memory-architecture-context-compaction)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
