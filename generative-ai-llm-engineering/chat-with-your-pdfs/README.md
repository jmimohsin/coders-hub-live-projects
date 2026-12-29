# Chat with Your PDFs

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=generative-ai-llm-engineering)

Answer a question with an exact passage and page number. Start with extracted text, then try a local PDF.

[Course](https://coders-hub.com/courses/generative-ai-llm-engineering) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/generative-ai-llm-engineering/projects/chat-with-your-pdfs)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/generative-ai-llm-engineering/chat-with-your-pdfs
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `generative-ai-llm-engineering/chat-with-your-pdfs`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Return policy | Which page mentions returns in a two-page handbook? | **Page 2** |
| Shipping | Shipping appears only on the first page. Where should the citation point? | **Page 1** |
| Missing policy | What should a warranty search return when the only policy covers returns? | **No evidence** |

## How it works

1. **Page text** — Keep each page separate so the citation survives extraction.
2. **Query words** — Normalize case and split on word boundaries. Count repeated terms once.
3. **Rank pages** — Score a page by the distinct question terms it contains.
4. **Cite evidence** — Abstain on zero overlap. The winning passage is a quote, not a generated answer.

**Try a change.** Split a long page into paragraphs while retaining its page number.

<details>
<summary>Which input needs OCR first?</summary>

**A scanned page without text** — A scan can look readable while providing no text for the index.

</details>

## Companion exercise

`assistant.mjs`

Optional local model exercise. Start Ollama separately with an installed model, then run node assistant.mjs followed by its model name and an optional example index starting at 0. Only sample text goes to the local model. The program prints a draft and never executes the reply.

## Try one change

Repeat a question with a smaller chunk size. Compare the cited passage and page number before trying a different retrieval method.

[Read the documentation · Ollama · Embeddings](https://docs.ollama.com/capabilities/embeddings)

## Before shipping

- [ ] Check page numbers against a document with a cover page.
- [ ] Test a missing answer and a scanned page before trusting a citation.

## Related lessons

- [Embeddings: Meaning as Points on a Map](https://coders-hub.com/courses/generative-ai-llm-engineering/embeddings-meaning-as-points-on-a-map)
- [RAG: The Complete Pipeline Step by Step](https://coders-hub.com/courses/generative-ai-llm-engineering/rag-complete-pipeline-step-by-step)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
