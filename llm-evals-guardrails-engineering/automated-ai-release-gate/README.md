# Automated AI Release Gate

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=llm-evals-guardrails-engineering)

Gate model releases with paired regression checks, a latency budget and a hard safety veto.

[Course](https://coders-hub.com/courses/llm-evals-guardrails-engineering) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/llm-evals-guardrails-engineering/projects/automated-ai-release-gate)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/llm-evals-guardrails-engineering/automated-ai-release-gate
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `llm-evals-guardrails-engineering/automated-ai-release-gate`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Stable | All prior passes survive and latency equals the 500 ms ceiling. Safety passed. What is the verdict? | **Ship** |
| Quality loss | One improvement offsets one lost pass. What does the paired gate report? | **Regression** |
| Safety failure | The hard safety check fails despite good quality. What is the verdict? | **Blocked** |
| Slow | The candidate passes every check except latency at 600 ms. What is the verdict? | **Too slow** |

## How it works

1. **Paired cases** — Evaluate the same examples on both versions.
2. **Check safety** — Missing results or a failed safety check block release.
3. **Find regressions** — Identify every baseline pass that became a failure.
4. **Release verdict** — Require the latency ceiling as well as preserved quality.

**Try a change.** Require a minimum evaluation set and report failure IDs as CI artifacts.

<details>
<summary>Why compare paired outcomes?</summary>

**An improvement can hide another case’s regression** — Equal summary scores can mask a newly broken critical example.

</details>

## Companion exercise

`report.mjs`

Find a release with acceptable latency that still fails a safety or regression check. Run node report.mjs to produce a local HTML comparison of all Automated AI Release Gate scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Start with a safe candidate and no regressions. Compare 500 ms with 501 ms, then flip the safety flag at 500 ms.

[Read the documentation · GitHub · Required status checks](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-protected-branches/about-protected-branches)

## Before shipping

- [ ] Keep safety cases mandatory even with a regression allowance.
- [ ] Compare the same prompts and versions on every release.

## Related lessons

- [Token, Latency & TTFT Cost Profiling](https://coders-hub.com/courses/llm-evals-guardrails-engineering/token-latency-ttft-cost-profiling)
- [CI/CD Pipeline Integration for Evals](https://coders-hub.com/courses/llm-evals-guardrails-engineering/cicd-pipeline-integration-for-evals)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
