# E-commerce Sales Dashboard

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=data-analytics-business-intelligence)

Build a sales dashboard that reconciles paid orders and refunds by channel. All money is in cents.

[Course](https://coders-hub.com/courses/data-analytics-business-intelligence) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/data-analytics-business-intelligence/projects/e-commerce-sales-dashboard)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/data-analytics-business-intelligence/e-commerce-sales-dashboard
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `data-analytics-business-intelligence/e-commerce-sales-dashboard`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| All sales | Two paid orders total 4,000 cents with 500 refunded. What remains? | **3500** |
| Web only | A web order captured 2,500 cents and refunded 500. What is net revenue? | **2000** |
| Store only | The store has a 1,500-cent paid order and an 800-cent void. What counts? | **1500** |

## How it works

1. **Order feed** — Use channel, status, amount and refund in each row.
2. **Filter channel** — Apply the chosen channel before computing totals.
3. **Net sales** — Subtract refunds from captured amounts only.
4. **Order metrics** — Divide by paid orders and show no average for an empty selection.

**Try a change.** Group by week and show the contribution from each channel.

<details>
<summary>What belongs in average order value?</summary>

**Paid order count** — The denominator is orders even when one order contains many items.

</details>

## Companion exercise

`report.mjs`

Reconcile paid sales with partial refunds before comparing channels. Run node report.mjs to produce a local HTML comparison of all E-commerce Sales Dashboard scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Increase one refund by 100 cents while keeping the paid orders fixed. Which channel changes and what happens to the order count?

[Read the documentation · SQLite · Aggregate functions](https://www.sqlite.org/lang_aggfunc.html)

## Before shipping

- [ ] Reconcile refunds against settled orders.
- [ ] Compare channel totals with the consolidated report.

## Related lessons

- [Business Metrics & Unit Economics: ARR, CAC, LTV & Metric Trees](https://coders-hub.com/courses/data-analytics-business-intelligence/business-metrics-unit-economics)
- [Visual Analytics & Chart Selection: Cognitive Load & Chart Clutter](https://coders-hub.com/courses/data-analytics-business-intelligence/visual-analytics-chart-selection)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
