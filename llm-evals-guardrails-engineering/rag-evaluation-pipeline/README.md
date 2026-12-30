# RAG Evaluation Pipeline

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=llm-evals-guardrails-engineering)

Separate retrieval failures from unsupported citations in a small RAG evaluation suite.

[Course](https://coders-hub.com/courses/llm-evals-guardrails-engineering) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/llm-evals-guardrails-engineering/projects/rag-evaluation-pipeline)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/llm-evals-guardrails-engineering/rag-evaluation-pipeline
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `llm-evals-guardrails-engineering/rag-evaluation-pipeline`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Small K | The evidence ranks second and K is one. Which check fails first? | **Retrieval miss** |
| Wrong citation | The correct document was retrieved but the response cites another. Which check fails? | **Citation miss** |
| Grounded ID | Evidence, citation and expected answer agree. What is the verdict? | **Pass** |

## How it works

1. **Gold evidence** — Identify the document that contains the expected evidence.
2. **Top K** — Keep only the first K retrieved IDs.
3. **Check citation** — Check whether the cited ID matches the known evidence in that window.
4. **Failure label** — Record answer correctness separately so lucky guesses remain visible.

**Try a change.** Add a passage-level support review and compute retrieval recall at several K values.

<details>
<summary>Does matching a citation ID prove entailment?</summary>

**No, inspect the actual passage** — A valid source can be quoted for a claim it never made.

</details>

## Companion exercise

`report.mjs`

Compare a missing passage with a correct passage cited incorrectly. Which stage needs work? Run node report.mjs to produce a local HTML comparison of all RAG Evaluation Pipeline scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Move the gold document just outside the top results. Increase k by one but leave a wrong citation in place. Which failure appears next?

[Read the documentation · Microsoft · Retrieval evaluation](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators)

## Before shipping

- [ ] Track retrieval failures separately from unsupported answers.
- [ ] Read cited passages to check that they actually support each claim.

## Related lessons

- [The RAG Triad: Context Relevance, Groundedness & Faithfulness](https://coders-hub.com/courses/llm-evals-guardrails-engineering/rag-triad-relevance-groundedness-faithfulness)
- [Hallucination Detection & Claim Verification](https://coders-hub.com/courses/llm-evals-guardrails-engineering/hallucination-detection-claim-verification)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
