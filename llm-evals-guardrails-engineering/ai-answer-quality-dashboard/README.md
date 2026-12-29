# AI Answer Quality Dashboard

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=llm-evals-guardrails-engineering)

Build an answer quality dashboard using transparent exact-match checks and segment-level failure counts.

[Course](https://coders-hub.com/courses/llm-evals-guardrails-engineering) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/llm-evals-guardrails-engineering/projects/ai-answer-quality-dashboard)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/llm-evals-guardrails-engineering/ai-answer-quality-dashboard
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `llm-evals-guardrails-engineering/ai-answer-quality-dashboard`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Mixed | One answer matches after trimming and the other has a wrong digit. What is accuracy? | **50%** |
| Case change | The only difference is capitalization. What is accuracy after normalization? | **100%** |
| Empty suite | No evaluation pairs were supplied. What should the report say? | **Unscored** |

## How it works

1. **Answer pairs** — Pair expected answers with candidate text and a segment.
2. **Normalize text** — Trim whitespace and normalize case without dropping meaningful digits.
3. **Score cases** — Record incorrect cases by segment.
4. **Report quality** — Report the sample size and leave empty evaluations unscored.

**Try a change.** Group misses by segment and inspect examples before changing normalization.

<details>
<summary>What can exact match miss?</summary>

**Equivalent paraphrases** — Equivalent answers can use different words.

</details>

## Companion exercise

`report.mjs`

Run node report.mjs to produce a local HTML comparison of all AI Answer Quality Dashboard scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

## Try one change

Change only capitalization and surrounding spaces, then change one word. Which difference survives normalization?

[Read the documentation · OpenAI · Evaluation best practices](https://platform.openai.com/docs/guides/evaluation-best-practices)

## Before shipping

- [ ] Inspect failures by segment before averaging.
- [ ] Have two reviewers score the same sample and resolve rubric disagreements.

## Related lessons

- [LLM-as-a-Judge Architecture & Bias Mitigation](https://coders-hub.com/courses/llm-evals-guardrails-engineering/llm-as-a-judge-bias-mitigation)
- [Exact & Semantic Similarity Metrics](https://coders-hub.com/courses/llm-evals-guardrails-engineering/exact-and-semantic-similarity-metrics)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
