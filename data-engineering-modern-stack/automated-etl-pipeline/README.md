# Automated ETL Pipeline

**Full Project** · ~75 min · [More projects from this course](https://coders-hub.com/projects?course=data-engineering-modern-stack)

Load JSON Lines sales into SQLite with exact cents, a reject log and replay-safe updates.

[Course](https://coders-hub.com/courses/data-engineering-modern-stack) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/data-engineering-modern-stack/projects/automated-etl-pipeline)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/data-engineering-modern-stack/automated-etl-pipeline
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `data-engineering-modern-stack/automated-etl-pipeline`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install Node.js 24 and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. No npm installation or account is required.

```sh
node test.mjs
node --test build/test.mjs
node build/app.mjs demo
```

Two valid orders total 545 cents. Line 3 goes to the reject log.

### Try it yourself

Generate the file once. Inspect .practice/rejects.json, correct the third amount and retry atomic mode. Run the same batch twice to check the total.

```sh
node build/app.mjs sample
node build/app.mjs load sales.jsonl partial
node build/app.mjs load sales.jsonl atomic
```

### Follow the code

1. **File input** in `build/app.mjs`. Generate one JSON object per line. Look for a malformed amount.
2. **Exact cents** in `build/extract.mjs`. Parse whole and fractional digits separately. 2.1 becomes 210 cents.
3. **SQLite load** in `build/warehouse.mjs`. Upsert each stable ID inside a transaction. Retry a corrected sale.
4. **Reject log** in `build/app.mjs`. Write line numbers without copying raw rows. Locate the rejected line in the source.
5. **Rollback** in `build/test.mjs`. Force a constraint violation on the second insert. The first insert rolls back too.

### Deployment boundary

Use local practice data. Partial mode commits valid rows. Atomic mode exits with code 2 on rejected input. The latest run replaces the reject log.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Import | Sales of 2.45 and 3 arrive with unique IDs. What is the total in cents? | **545** |
| Replay | The same two-dollar sale is replayed. How many cents are loaded? | **200** |
| Bad row | One row is invalid and the other is 4.50. How many cents survive? | **450** |

## How it works

1. **Extract rows** — Each input row carries a sale ID and a decimal amount.
2. **Clean fields** — Trim whitespace and quarantine malformed amounts.
3. **Upsert IDs** — Replace the previous row for an ID with its last valid revision.
4. **Reconcile** — Reconcile integer cents against the accepted records.

**Try a change.** Add a checkpoint that advances only after the batch commits.

<details>
<summary>What makes retries safe?</summary>

**A stable sale ID** — A replay targets the same record.

</details>

## Companion exercise

`report.mjs`

Find the repeated order ID and check why replaying the batch keeps the total stable. Run node report.mjs to produce a local HTML comparison of all Automated ETL Pipeline scenarios. Open report.html in a browser. Optionally supply a JSON file containing an array of [label, input] pairs matching the examples. Use trusted, small fixture files only.

To keep the first report and compare another run, use `node report.mjs --out second.html`. Existing files are protected.

## Try one change

Replay an identical row with the same ID. Compare the warehouse total with a second run using a different ID.

[Read the documentation · SQLite · UPSERT](https://www.sqlite.org/lang_upsert.html)

## Before shipping

- [ ] Keep rejected row IDs and reasons for replay.
- [ ] Check that a rerun updates the same warehouse keys.

## Related lessons

- [ETL vs. ELT: Modern Cloud Data Stacks](https://coders-hub.com/courses/data-engineering-modern-stack/etl-vs-elt-modern-cloud-data-stacks)
- [Orchestration & DAGs with Apache Airflow](https://coders-hub.com/courses/data-engineering-modern-stack/orchestration-dags-apache-airflow)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
