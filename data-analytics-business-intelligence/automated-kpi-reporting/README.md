# Automated KPI Reporting

**Full Project** · ~60 min · [More projects from this course](https://coders-hub.com/projects?course=data-analytics-business-intelligence)

Publish a weekly HTML signup report from dated records and withhold comparisons for stale or incomplete weeks.

[Course](https://coders-hub.com/courses/data-analytics-business-intelligence) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/data-analytics-business-intelligence/projects/automated-kpi-reporting)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/data-analytics-business-intelligence/automated-kpi-reporting
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `data-analytics-business-intelligence/automated-kpi-reporting`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. No npm installation or account is required.

```sh
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

The sample meets the goal of 20. The report includes seven bars and a signed difference.

### Try it yourself

Generate week.json once. Remove a daily row, publish again and open the printed HTML path. Restore the row with a zero to compare missing data with a real observation.

```sh
node build/app.mjs sample
node build/app.mjs publish week.json
```

### Follow the code

1. **app** in `build/Weekly input.mjs`. Generate a local JSON file using the sample switch. Check the target and timestamp.
2. **week** in `build/Calendar.mjs`. Align the rows to seven UTC dates. Reject repeats and dates outside the week.
3. **week** in `build/Freshness.mjs`. Pass the counts and age to the browser model. At exactly 24 hours the data is still fresh.
4. **report** in `build/HTML output.mjs`. Render each count against the largest day. Incomplete weeks withhold the difference.
5. **test** in `build/Date checks.mjs`. Run the leap-day and missing-day checks. Zero survives the calendar join.

### Deployment boundary

Publishing replaces the report for the same week in .practice. Exit code 2 flags missing or stale data for a scheduler. No email is sent.

## Run the browser model locally

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| At goal | The target is 20 and the seven observations total 20. What goes in the report? | **On target** |
| Quiet Sunday | Sunday records zero and the week ends at 16 of 20. What is the verdict? | **Below target** |
| Feed delayed | Sunday’s observation is missing. Can the week be judged against the goal? | **Incomplete** |

## How it works

1. **Daily counts** — Collect the expected number of daily observations.
2. **Validate week** — Reject blanks before doing arithmetic. A measured zero is valid.
3. **Compare target** — Compare the complete total to the weekly goal.
4. **Publish bulletin** — Include the signed gap so a manager can see the size of the miss.

**Try a change.** Write one dated Markdown report per week and add a missing-data warning.

<details>
<summary>How can reruns avoid duplicate reports?</summary>

**Replace by week and metric** — A stable reporting key identifies the same bulletin on a retry.

</details>

## Companion exercise

`report.mjs`

Run node report.mjs to produce a local HTML comparison of all Automated KPI Reporting scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

## Try one change

Set the weekly goal equal to the observed total. Now remove one day and compare a missing observation with zero signups.

[Read the documentation · MDN · Array.reduce](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce)

## Before shipping

- [ ] Publish an explicit freshness timestamp.
- [ ] Keep incomplete periods out of the trend comparison.

## Related lessons

- [Business Metrics & Unit Economics: ARR, CAC, LTV & Metric Trees](https://coders-hub.com/courses/data-analytics-business-intelligence/business-metrics-unit-economics)
- [Designing Executive Dashboards: Visual Hierarchy & Actionable BI](https://coders-hub.com/courses/data-analytics-business-intelligence/designing-executive-dashboards)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
