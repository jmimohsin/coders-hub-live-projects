# Multi-Tool Workflow Assistant

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=ai-agents-mcp-architecture)

Compose an offline fixture lookup, price calculator and quote writer. Stop when a tool fails its input contract.

[Course](https://coders-hub.com/courses/ai-agents-mcp-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/ai-agents-mcp-architecture/projects/multi-tool-workflow-assistant)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/ai-agents-mcp-architecture/multi-tool-workflow-assistant
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `ai-agents-mcp-architecture/multi-tool-workflow-assistant`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Quote | Three pens cost 150 cents each. What is the draft total? | **450** |
| Missing item | The catalog has no pad entry. What stops the workflow? | **Unknown SKU** |
| Zero quantity | A known product has quantity zero. What stops the workflow? | **Invalid quantity** |

## How it works

1. **Tool registry** — Register named tools locally and expose only known SKUs.
2. **Find product** — Stop on a missing price before arithmetic.
3. **Validate count** — Accept a positive whole quantity only.
4. **Draft quote** — Write an itemized draft without submitting an order.

**Try a change.** Add a discount tool and a maximum total before generating the draft.

<details>
<summary>Why validate between calls?</summary>

**One tool can return unusable input for the next** — Explicit contracts stop errors from propagating.

</details>

## Companion exercise

`assistant.mjs`

Cut the tool budget by one and check which part of the quote can still be produced. Optional local model exercise. Start Ollama separately with an installed model, then run node assistant.mjs followed by its model name and an optional example index starting at 0. Only sample text goes to the local model. The program prints a draft and never executes the reply.

## Try one change

Give the calculator a quantity of zero. Which step must stop before a quote can be written?

[Read the documentation · JSON Schema · Required properties](https://json-schema.org/understanding-json-schema/reference/object)

## Before shipping

- [ ] Record every attempted tool in the budget.
- [ ] Stop instead of issuing a partial quote when a lookup fails.

## Related lessons

- [Tools, Resources, and Prompts: The Three MCP Pillars](https://coders-hub.com/courses/ai-agents-mcp-architecture/tools-resources-prompts-three-mcp-pillars)
- [Error Recovery, Retries & Self-Correction](https://coders-hub.com/courses/ai-agents-mcp-architecture/error-recovery-retries-self-correction)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
