# Multi-Model AI Assistant

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=generative-ai-llm-engineering)

Route a request to the cheapest model that meets its context and latency limits. Compare fixture responses without using API keys.

[Course](https://coders-hub.com/courses/generative-ai-llm-engineering) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/generative-ai-llm-engineering/projects/multi-model-ai-assistant)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/generative-ai-llm-engineering/multi-model-ai-assistant
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `generative-ai-llm-engineering/multi-model-ai-assistant`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Short prompt | Which adapter fits 700 tokens within 900 ms at the lowest cost? | **Fast** |
| Long report | Which adapter can handle 5,000 tokens in 900 ms? | **Long** |
| Urgent report | Can either adapter process 5,000 tokens within 300 ms? | **No fit** |

## How it works

1. **Request** — Reserve room for both input and output tokens.
2. **Model catalog** — Give each adapter a context limit, delay estimate and example response.
3. **Apply limits** — Drop models that exceed either constraint before considering price.
4. **Choose reply** — Return an explicit refusal when no adapter fits.

**Try a change.** Add an adapter for a local model and compare measured latency against the fixture.

<details>
<summary>Why reserve response tokens?</summary>

**The output also uses context** — Filling the window with input leaves no space for a reply.

</details>

## Companion exercise

`assistant.mjs`

Tighten the deadline and check whether the cheapest model is still eligible. Optional local model exercise. Start Ollama separately with an installed model, then run node assistant.mjs followed by its model name and an optional example index starting at 0. Only sample text goes to the local model. The program prints a draft and never executes the reply.

## Try one change

Set the request length exactly at the cheapest eligible model’s context limit. Add one token and check the route again.

[Read the documentation · Ollama · Context length](https://docs.ollama.com/context-length)

## Before shipping

- [ ] Reserve context for the response as well as the prompt.
- [ ] Measure observed latency before setting a service target.

## Related lessons

- [Temperature, Sampling & Context Windows](https://coders-hub.com/courses/generative-ai-llm-engineering/temperature-sampling-context-windows)
- [Production LLM Engineering — Cost, Latency & Reliability](https://coders-hub.com/courses/generative-ai-llm-engineering/cost-latency-shipping-ai-production)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
