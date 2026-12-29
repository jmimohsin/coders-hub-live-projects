# Subscription Revenue Analytics

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=sql-relational-database-mastery)

Reconstruct monthly recurring revenue from contracts, including annual billing and cancellations.

[Course](https://coders-hub.com/courses/sql-relational-database-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/sql-relational-database-mastery/projects/subscription-revenue-analytics)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/sql-relational-database-mastery/subscription-revenue-analytics
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `sql-relational-database-mastery/subscription-revenue-analytics`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Month 1 | Only a monthly contract worth 30 is active. What is MRR? | **30** |
| Month 2 | A 120 annual plan joins a 30 monthly plan. What is MRR? | **40** |
| Month 4 | The monthly plan has ended and only the 120 annual plan remains. What is MRR? | **10** |

## How it works

1. **Contracts** — Use month numbers and an exclusive end date.
2. **Active window** — Include the starting month and exclude the cancellation month.
3. **Normalize fees** — Divide prepaid fees by the number of covered months.
4. **Monthly revenue** — Add the monthly contributions before rounding the total.

**Try a change.** Use LAG to report changes from the prior month.

<details>
<summary>Which event increases MRR by ten dollars?</summary>

**A $120 annual signup** — A one-time fee creates no recurring obligation.

</details>

## Companion exercise

`project.sql`

Open project.sql in a fresh SQLite database and run it as a script. Check the monthly totals of 30, 40, 40 and 10, then inspect each change.

## Try one change

Compare an annual fee of 1200 with a monthly fee of 100. Advance to the contract’s end month and check which fees still count.

[Read the documentation · SQLite · Date and time functions](https://www.sqlite.org/lang_datefunc.html)

## Before shipping

- [ ] Compare recurring revenue with invoiced cash separately.
- [ ] Audit cancellations and upgrades at the end of each billing interval.

## Related lessons

- [Aggregations & The GROUP BY Conveyor Belt](https://coders-hub.com/courses/sql-relational-database-mastery/aggregations-group-by-conveyor-belt)
- [Window Functions Demystified: Partitions & Rankings](https://coders-hub.com/courses/sql-relational-database-mastery/window-functions-demystified)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
