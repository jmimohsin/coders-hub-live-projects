# Data Quality Monitor

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=data-engineering-modern-stack)

Quarantine records that violate a customer data contract and report every failing rule.

[Course](https://coders-hub.com/courses/data-engineering-modern-stack) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/data-engineering-modern-stack/projects/data-quality-monitor)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/data-engineering-modern-stack/data-quality-monitor
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `data-engineering-modern-stack/data-quality-monitor`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Clean | A new ID has age zero. How many rows fail? | **0** |
| Two defects | One row repeats an ID and has a negative age. How many rows fail? | **1** |
| Two bad rows | One row lacks an ID and another lacks an age. How many rows fail? | **2** |

## How it works

1. **Customer rows** — Read a customer ID and a nonnegative integer age.
2. **Check keys** — Flag missing and repeated IDs within the batch.
3. **Validate fields** — Keep every failure so one bad field cannot hide another.
4. **Quality report** — Count invalid rows once even when they violate several rules.

**Try a change.** Block publication when the invalid-row rate exceeds a configurable threshold.

<details>
<summary>Why retain a quarantine record?</summary>

**To repair and replay it** — A reason code makes the rejected record actionable.

</details>

## Companion exercise

`report.mjs`

Look for a row with two defects and check whether it counts as one rejected row. Run node report.mjs to produce a local HTML comparison of all Data Quality Monitor scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Give a duplicate customer ID a negative age. Check whether the report preserves both reasons for quarantine.

[Read the documentation · PostgreSQL · Constraints](https://www.postgresql.org/docs/current/ddl-constraints.html)

## Before shipping

- [ ] Validate column types before ingestion.
- [ ] Attach sample rejects and affected row counts to an alert.

## Related lessons

- [Transformation with dbt & SQL Models](https://coders-hub.com/courses/data-engineering-modern-stack/transformation-dbt-sql-models)
- [Data Quality, Schema Evolution & Anomaly Alerts](https://coders-hub.com/courses/data-engineering-modern-stack/data-quality-schema-evolution-anomaly-alerts)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
