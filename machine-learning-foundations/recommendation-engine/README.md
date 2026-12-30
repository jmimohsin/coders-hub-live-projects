# Recommendation Engine

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=machine-learning-foundations)

Rank unseen titles using tag overlap and explain each recommendation with its matching tags.

[Course](https://coders-hub.com/courses/machine-learning-foundations) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/machine-learning-foundations/projects/recommendation-engine)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/machine-learning-foundations/recommendation-engine
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `machine-learning-foundations/recommendation-engine`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Space fan | A space fan has already seen Moon. Which remaining space title wins? | **Voyage** |
| Ocean fan | Voyage covers space history and Reef covers the ocean. Which matches an ocean fan? | **Reef** |
| New account | What should the engine do with an empty interest profile? | **Ask for interests** |

## How it works

1. **Viewing history** — Start with liked tags and already seen titles.
2. **Build profile** — Deduplicate interests so repeated likes cannot inflate overlap.
3. **Score titles** — Score each candidate using intersection divided by union.
4. **Recommend** — Remove watched items and avoid recommending a zero match.

**Try a change.** Break score ties using a freshness signal.

<details>
<summary>Why divide by the union?</summary>

**To account for extra unmatched tags** — A large catalog entry should not win solely because it carries many tags.

</details>

## Companion exercise

`report.mjs`

Check that a previously seen title stays out of the results even when its tags match. Run node report.mjs to produce a local HTML comparison of all Recommendation Engine scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Mark the highest-ranked title as seen. Compare the next recommendation’s matching tags with the original winner.

[Read the documentation · Google · Content-based filtering](https://developers.google.com/machine-learning/recommendation/content-based/basics)

## Before shipping

- [ ] Collect preferences when no interests are available.
- [ ] Check whether repeated interactions skew rankings.

## Related lessons

- [Train, Validate and Test Without Overfitting](https://coders-hub.com/courses/machine-learning-foundations/data-preprocessing-feature-engineering)
- [Unsupervised Learning: K-Means Clustering & PCA](https://coders-hub.com/courses/machine-learning-foundations/unsupervised-learning-kmeans-pca)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
