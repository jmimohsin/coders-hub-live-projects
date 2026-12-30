# AI Answer Quality Dashboard

**Full Project** · ~60 min · [More projects from this course](https://coders-hub.com/projects?course=llm-evals-guardrails-engineering)

Compare baseline and candidate answers by segment and publish an expandable HTML evaluation dashboard.

[Course](https://coders-hub.com/courses/llm-evals-guardrails-engineering) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/llm-evals-guardrails-engineering/projects/ai-answer-quality-dashboard)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/llm-evals-guardrails-engineering/ai-answer-quality-dashboard
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `llm-evals-guardrails-engineering/ai-answer-quality-dashboard`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. No npm installation or account is required.

```sh
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

The sample requires review. A math fix cannot compensate for a city regression.

### Try it yourself

Open .practice/answers.html and expand both segments. Correct Milan to Rome in the candidate field, rerun check and compare the decision.

```sh
node build/app.mjs sample
node build/app.mjs check answers.json 80
```

### Follow the code

1. **Case file** in `build/app.mjs`. Generate paired answers and stable case IDs. Never reuse a case ID.
2. **Comparison** in `build/score.mjs`. Trim whitespace and normalize case. A blank candidate may represent an abstention.
3. **Release gate** in `build/score.mjs`. Check every segment and count regressions. A single regression can block a passing average.
4. **HTML review** in `build/dashboard.mjs`. Escape each answer before embedding it in the page. Expand the comparison to inspect candidate text.
5. **Input checks** in `build/test.mjs`. Test duplicate IDs and literal markup. An exact cutoff is sufficient without regressions.

### Deployment boundary

This is normalized exact matching on local data. It cannot determine general factual accuracy. Check mode exits with code 2 for review.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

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

Compare a failing segment with the overall score before approving the candidate. Run node report.mjs to produce a local HTML comparison of all AI Answer Quality Dashboard scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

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
