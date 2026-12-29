# Inventory Management System

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=sql-relational-database-mastery)

Reserve inventory exactly once per request and prevent stock from going negative.

[Course](https://coders-hub.com/courses/sql-relational-database-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/sql-relational-database-mastery/projects/inventory-management-system)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/sql-relational-database-mastery/inventory-management-system
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `sql-relational-database-mastery/inventory-management-system`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Retry | A two-unit reservation against five is replayed with the same ID. What remains? | **3** |
| Oversell | A customer requests six of five available units. How many remain? | **5** |
| Exact stock | A single request reserves all five available units. How many remain? | **0** |

## How it works

1. **Stock ledger** — Begin with a single SKU and its available quantity.
2. **Request IDs** — Check the request ID before applying any mutation.
3. **Guard quantity** — Reject nonpositive, fractional and excessive reservations.
4. **Commit stock** — Record accepted IDs and the new quantity together in the SQL transaction.

**Try a change.** Add a cancellation transaction that restores stock exactly once.

<details>
<summary>Where should the stock check happen?</summary>

**Inside the guarded update** — Concurrent clients can observe the same stale balance.

</details>

## Companion exercise

`project.sql`

Open project.sql in a fresh SQLite database and run it as a script. Two identical requests and an oversell leave three units. Retry with an exact reservation of three.

## Try one change

Reserve the exact remaining quantity, then repeat the same request ID. Check both the final stock and the number of accepted reservations.

[Read the documentation · SQLite · Transactions](https://www.sqlite.org/lang_transaction.html)

## Before shipping

- [ ] Enforce a unique request ID in the same transaction as the stock change.
- [ ] Race two orders for the last unit and confirm only one succeeds.

## Related lessons

- [Database Design & Normalization: 1NF to 3NF](https://coders-hub.com/courses/sql-relational-database-mastery/database-design-normalization-1nf-3nf)
- [Transactions, ACID & Locking: Concurrency & Isolation](https://coders-hub.com/courses/sql-relational-database-mastery/transactions-acid-locking)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
