# Fraud Detection Model

**Full Project** · ~75 min · [More projects from this course](https://coders-hub.com/projects?course=machine-learning-foundations)

Train a logistic fraud classifier and compare false alarms with missed cases on held-out synthetic transactions.

[Course](https://coders-hub.com/courses/machine-learning-foundations) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/machine-learning-foundations/projects/fraud-detection-model)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/machine-learning-foundations/fraud-detection-model
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `machine-learning-foundations/fraud-detection-model`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. No npm installation or account is required.

```sh
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

Three rows compare 40 held-out transactions at thresholds 0.2, 0.5 and 0.8.

### Try it yourself

Compare misses and false alarms. Save [{"amount":120,"attempts":2}] as transactions.json and run node build/app.mjs score transactions.json.

```sh
node build/app.mjs threshold 0.35
node build/app.mjs threshold 0.8
```

### Follow the code

1. **Data split** in `build/app.mjs`. Generate 120 labeled examples and reserve the last 40. Training sees only 80 rows.
2. **Features** in `build/model.mjs`. Scale amount and attempt count and add an intercept. Reject negative amounts.
3. **Fit weights** in `build/model.mjs`. Update all weights using the average gradient. Compare two very different transactions.
4. **Review cost** in `build/metrics.mjs`. Count misses at eight units and false alarms at one. Check the denominator before reporting precision.
5. **Boundaries** in `build/test.mjs`. Test the exact review cutoff. A score equal to the cutoff enters review.

### Deployment boundary

Synthetic data and illustrative costs are for practice only. Do not use these scores to make payment decisions.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Balanced | Scores are approximately 0.95, 0.50 and 0.12. How many meet a 0.50 cutoff? | **2** |
| Strict | How many scores among 0.95, 0.50 and 0.12 meet a 0.90 cutoff? | **1** |
| Broad | How many scores among 0.95, 0.50 and 0.12 meet a 0.10 cutoff? | **3** |

## How it works

1. **Risk signals** — Use a toy model with a new-device flag, transaction size and known label.
2. **Score records** — Apply a fixed logistic score without using the label.
3. **Review queue** — Flag scores at or above the selected threshold.
4. **Audit errors** — Use labels only to count flagged legitimate records and missed positives.

**Try a change.** Plot recall against review volume on a larger synthetic holdout.

<details>
<summary>What can a high threshold increase?</summary>

**Missed positives** — Raising the cutoff shrinks the flagged set.

</details>

## Companion exercise

`report.mjs`

Raise the cutoff and compare missed fraud with false alarms. Run node report.mjs to produce a local HTML comparison of all Fraud Detection Model scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Set the review threshold exactly equal to one score, then raise it slightly. Track the false positives and missed fraud separately.

[Read the documentation · scikit-learn · Decision thresholds](https://scikit-learn.org/stable/modules/classification_threshold.html)

## Before shipping

- [ ] Measure recall on later, unseen transactions.
- [ ] Budget for manual reviews and monitor false alarms by cohort.

## Related lessons

- [Logistic Regression & Binary Classification](https://coders-hub.com/courses/machine-learning-foundations/logistic-regression-binary-classification)
- [Model Evaluation & The Confusion Matrix](https://coders-hub.com/courses/machine-learning-foundations/model-evaluation-confusion-matrix)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
