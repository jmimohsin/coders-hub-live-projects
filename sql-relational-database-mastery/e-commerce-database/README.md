# E-commerce Database

**Full Project** · ~75 min · [More projects from this course](https://coders-hub.com/projects?course=sql-relational-database-mastery)

Build a SQLite checkout that reserves stock, handles repeated receipts and reverses a sale in one transaction.

[Course](https://coders-hub.com/courses/sql-relational-database-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/sql-relational-database-mastery/projects/e-commerce-database)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/sql-relational-database-mastery/e-commerce-database
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `sql-relational-database-mastery/e-commerce-database`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Use Node.js 24 from the extracted project folder. Keep the `build` directory alongside `main.mjs` and `test.mjs`. No npm install or online account is needed.

```sh
node --test build/test.mjs
node build/app.mjs demo
```

The demo collects 1,500 cents once. A repeat returns Replay. Refunding the persistent order restores stock.

### Try it yourself

Use a fresh receipt if you have already run the exercise. Try buying one book and 99 pens on a new receipt. Compare stock before and after the rejected order.

```sh
node build/app.mjs buy r1 book:1 pen:2
node build/app.mjs buy r1 book:1 pen:2
node build/app.mjs report
node build/app.mjs refund r1
```

The demo is isolated. Regular commands keep local data in `.practice/`. Keep that directory out of Git. To start fresh, use a clean copy of the project.

### Follow the code

1. **Create a transaction boundary** in `build/store.mjs`. Reserve the write transaction before checking the receipt or stock. Identify the rollback path.
2. **Model the sale** in `build/shop.mjs`. Separate products, order headers and lines. Capture prices in cents at checkout. Find the key preventing duplicate lines.
3. **Protect retries** in `build/shop.mjs`. Merge quantities and sort the basket so item order does not change the receipt. Try the same receipt with a different quantity and expect a conflict.
4. **Reverse a payment** in `build/app.mjs`. Run the refund command and compare the report against the original order. A second refund must leave inventory untouched.
5. **Force a partial failure** in `build/test.mjs`. Use a valid book and too many pens in a single transaction. The failed checkout must leave no receipt or stock change.

### Deployment boundary

The catalogue and payments are fictional. Before sharing a service, add authorization, migrations, backups and reconciliation with a payment provider.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Ada | Ada bought two items at 30 cents and one at 10. Another order was void. How much did she pay? | **70** |
| Sam | Sam’s only line contains one 80-cent item. What is his total? | **80** |
| Jo | Jo has no paid orders. What does the dashboard return? | **0** |

## How it works

1. **Order headers** — Store status once per order and unit price on each line.
2. **Paid IDs** — Build a lookup of paid order IDs.
3. **Join lines** — Join by order ID even when lines arrive out of order.
4. **Receipt total** — Sum quantity times historical price for the selected customer.

**Try a change.** Add foreign keys for products and test a rejected orphan line.

<details>
<summary>What preserves the original sale amount?</summary>

**Unit price at checkout** — Changing the catalog must leave historical receipts intact.

</details>

## Companion exercise

`project.sql`

Open project.sql in a fresh SQLite database and run it as a script. Ada’s paid order totals 70 cents across two lines. Sam’s totals 80.

## Try one change

Add a second line item to a paid order and another to a cancelled order. Which one changes the customer’s total?

[Read the documentation · SQLite · SELECT and joins](https://www.sqlite.org/lang_select.html)

## Before shipping

- [ ] Reconcile the total against a receipt with two line items.
- [ ] Verify that a customer with no orders still gets zero.

## Related lessons

- [JOINs Visualized: Combining Tables Row by Row](https://coders-hub.com/courses/sql-relational-database-mastery/joins-visualized-row-by-row)
- [Database Design & Normalization: 1NF to 3NF](https://coders-hub.com/courses/sql-relational-database-mastery/database-design-normalization-1nf-3nf)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
