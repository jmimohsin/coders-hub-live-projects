# Order Management Backend

**Full Project** · ~75 min · [More projects from this course](https://coders-hub.com/projects?course=java-spring-boot-enterprise)

Build a Java HTTP backend that enforces order transitions, deduplicates retries and handles refunds.

[Course](https://coders-hub.com/courses/java-spring-boot-enterprise) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/java-spring-boot-enterprise/projects/order-management-backend)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/java-spring-boot-enterprise/order-management-backend
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `java-spring-boot-enterprise/order-management-backend`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Install JDK 17 or newer and open the extracted project folder. Keep build/ beside main.mjs and test.mjs. Compile the Java files from the project root. The separate browser model uses Node.js.

```sh
javac -d out build/App.java build/Api.java build/Orders.java build/Test.java
java -cp out Test
java -cp out App
```

The HTTP tests pass and the demo prints PAID, REFUND_DUE and REFUNDED.

### Try it yourself

Set PORT in your shell before starting the server to change the default port. Use the printed loopback address.

In another terminal run curl -X POST -H "Event-Id: e1" http://127.0.0.1:8789/orders/o1/pay twice. Read http://127.0.0.1:8789/orders/o1 in a browser. Try ship with e2 and cancel with e3. Stop with Ctrl+C.

```sh
java -cp out App serve
```

### Follow the code

1. **Order rules** in `build/Orders.java`. Define legal moves and reject shipment before payment. A paid cancellation requires a refund.
2. **Retry ledger** in `build/Orders.java`. Associate each accepted event ID with its original response. Replaying payment after shipment must leave the order shipped.
3. **HTTP routes** in `build/Api.java`. Expose read and transition routes on loopback. Conflicting changes return 409.
4. **Client and server** in `build/App.java`. Run a temporary server and submit three requests. The final status is REFUNDED.
5. **HTTP checks** in `build/Test.java`. Exercise two orders and retry an earlier event. The same ID cannot authorize another order.

### Deployment boundary

This single-process loopback API keeps state in memory. Restarting clears orders. It has no payment provider or public authentication.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Early shipment | An unpaid order receives a shipment command. What state remains? | **New** |
| Dispatched | A paid order ships and then receives a cancellation. What state remains? | **Shipped** |
| Cancellation | A paid order is cancelled before dispatch. What action is due? | **Refund due** |

## How it works

1. **New order** — Create an unpaid order and an empty history.
2. **Allowed moves** — Describe legal moves from each state.
3. **Apply events** — Ignore invalid events while recording why they failed.
4. **Audit history** — Expose both the final state and every attempted change.

**Try a change.** Persist a version with each order to detect conflicting edits.

<details>
<summary>What should follow cancellation of a paid order?</summary>

**A refund workflow** — The previous payment must be reconciled.

</details>

## Companion exercise

`Main.java`

Run java Main.java with JDK 17 or newer. Run the transition tests, then add a legal refund event to the enum and the transition table.

## Try one change

Cancel an unpaid order and then cancel a paid order. Why does only the second sequence create a refund obligation?

[Read the documentation · Java · Map lookups](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html)

## Before shipping

- [ ] Persist each order transition and its audit entry together.
- [ ] Retry cancellation after a refund and inspect the ledger.

## Related lessons

- [Spring Data JPA & Hibernate Internals](https://coders-hub.com/courses/java-spring-boot-enterprise/spring-data-jpa-hibernate-internals)
- [Database Transactions & ACID Isolation Levels](https://coders-hub.com/courses/java-spring-boot-enterprise/database-transactions-acid-isolation-levels)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
