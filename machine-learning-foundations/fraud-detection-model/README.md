# Fraud Detection Model

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=machine-learning-foundations)

Evaluate a synthetic fraud classifier by moving its review threshold and counting missed cases and false alarms.

[Course](https://coders-hub.com/courses/machine-learning-foundations) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/machine-learning-foundations/projects/fraud-detection-model)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/machine-learning-foundations/fraud-detection-model
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `machine-learning-foundations/fraud-detection-model`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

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

Run node report.mjs to produce a local HTML comparison of all Fraud Detection Model scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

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
