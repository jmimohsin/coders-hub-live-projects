# Webhook Signature Verifier

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=cybersecurity-essentials)

Verify a signed webhook with Web Crypto and reject stale deliveries. The shared key here is a public test fixture.

[Course](https://coders-hub.com/courses/cybersecurity-essentials) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/cybersecurity-essentials/projects/webhook-signature-verifier)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/cybersecurity-essentials/webhook-signature-verifier
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `cybersecurity-essentials/webhook-signature-verifier`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Original | The fresh signed body arrives unchanged. What is the result? | **Verified** |
| Whitespace | Whitespace changes inside the received JSON. What is the result? | **Rejected** |
| Late arrival | An unchanged event arrives 301 seconds after signing. What is the result? | **Expired** |

## How it works

1. **Raw body** — Preserve the exact JSON body including whitespace.
2. **Test signature** — Sign a timestamp and body using the fixture sender.
3. **Freshness** — Reject timestamps outside the five-minute tolerance.
4. **Verify bytes** — Verify the received bytes with the platform HMAC implementation before parsing.

**Try a change.** Cache accepted event IDs with expiry and test repeated delivery.

<details>
<summary>What else stops a repeated valid delivery inside the window?</summary>

**An event ID ledger** — Freshness alone permits duplicate events during the allowed interval.

</details>

## Companion exercise

`server.mjs`

Run node server.mjs and open the printed loopback URL. The self-test signs a local event with a test key and posts it to the receiver. The receiver verifies the original bytes and checks the event ID.

## Try one change

Compare the original body with a version containing one extra space. Why can matching JSON values produce different verification results?

[Read the documentation · GitHub · Validating webhook deliveries](https://docs.github.com/en/webhooks/using-webhooks/validating-webhook-deliveries)

## Before shipping

- [ ] Use provider test fixtures with the original request bytes.
- [ ] Record processed event IDs so retries do not duplicate work.

## Related lessons

- [How Apps Store Passwords and Verify Logins](https://coders-hub.com/courses/cybersecurity-essentials/hashing-vs-encryption-cryptography)
- [Secrets & Dependency Safety](https://coders-hub.com/courses/cybersecurity-essentials/secrets-dependency-safety)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
