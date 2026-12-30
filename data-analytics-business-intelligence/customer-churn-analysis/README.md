# Customer Churn Analysis

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=data-analytics-business-intelligence)

Calculate monthly customer churn using only customers active on the first day.

[Course](https://coders-hub.com/courses/data-analytics-business-intelligence) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/data-analytics-business-intelligence/projects/customer-churn-analysis)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/data-analytics-business-intelligence/customer-churn-analysis
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `data-analytics-business-intelligence/customer-churn-analysis`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| February | One of two opening customers leaves during February. What is churn? | **50%** |
| March | Both customers active in March remain through the month. What is churn? | **0%** |
| Before launch | How should a month with no opening customers be reported? | **No cohort** |

## How it works

1. **Customer dates** — Represent each membership by first active month and first inactive month.
2. **Opening cohort** — Exclude later joiners and anyone who already left.
3. **Count exits** — An exit belongs to this month if next month is the first inactive one.
4. **Churn rate** — An empty cohort has no measurable churn rate.

**Try a change.** Compare retention for two signup cohorts at the same account age.

<details>
<summary>Why exclude mid-period signups?</summary>

**They were outside the original risk group** — Adding new customers can conceal losses among existing customers.

</details>

## Companion exercise

`report.mjs`

Check who belonged to the opening cohort before attributing a loss to churn. Run node report.mjs to produce a local HTML comparison of all Customer Churn Analysis scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Move a customer’s start month from the current month to the next one. Recalculate the opening cohort before computing the rate.

[Read the documentation · PostgreSQL · Range bounds](https://www.postgresql.org/docs/current/rangetypes.html)

## Before shipping

- [ ] Choose one timezone for month boundaries.
- [ ] Check retention against the original cohort after each month.

## Related lessons

- [Business Metrics & Unit Economics: ARR, CAC, LTV & Metric Trees](https://coders-hub.com/courses/data-analytics-business-intelligence/business-metrics-unit-economics)
- [Cohort Analysis & Retention Curves: Diagnosing User Churn](https://coders-hub.com/courses/data-analytics-business-intelligence/cohort-analysis-retention-curves)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
