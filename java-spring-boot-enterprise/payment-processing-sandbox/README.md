# Payment Processing Sandbox

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=java-spring-boot-enterprise)

Reconcile sandbox charges by idempotency key. Detect retries with a changed amount before touching the balance.

[Course](https://coders-hub.com/courses/java-spring-boot-enterprise) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/java-spring-boot-enterprise/projects/payment-processing-sandbox)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/java-spring-boot-enterprise/payment-processing-sandbox
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `java-spring-boot-enterprise/payment-processing-sandbox`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Retry | The same 500-cent charge arrives twice under one key. What settles? | **500** |
| Changed amount | A 300-cent receipt is replayed with 420 under the same key. What settles? | **300** |
| Two charges | Two independent keys carry 300 and 420 cents. What settles? | **720** |

## How it works

1. **Test charges** — Use integer cents and synthetic request IDs only.
2. **Lookup receipt** — Retrieve a previous receipt by its request key.
3. **Compare amount** — Reject a reused key if the amount differs.
4. **Settle once** — Record the first valid amount and total only accepted charges.

**Try a change.** Test parallel submissions with a database uniqueness constraint.

<details>
<summary>What should be unique per operation?</summary>

**The idempotency key** — Two customers can owe the same amount.

</details>

## Companion exercise

`Main.java`

Run java Main.java with JDK 17 or newer. Inspect how putIfAbsent handles retries in one process. The test verifies the final balance after concurrent requests. A durable service also needs transactional storage.

## Try one change

Replay a sandbox charge with the same key and amount. Then keep the key but change the amount. Compare the ledger totals.

[Read the documentation · Stripe · Idempotent requests](https://docs.stripe.com/api/idempotent_requests)

## Before shipping

- [ ] Persist idempotency keys and receipts in one transaction.
- [ ] Compare retries with the original amount before settling.

## Related lessons

- [Database Transactions & ACID Isolation Levels](https://coders-hub.com/courses/java-spring-boot-enterprise/database-transactions-acid-isolation-levels)
- [Microservices: OpenFeign, Kafka Event Streams & Resilience4j](https://coders-hub.com/courses/java-spring-boot-enterprise/microservices-openfeign-kafka-resilience4j)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
