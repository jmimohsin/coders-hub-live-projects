# Secure Login System

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=cybersecurity-essentials)

Build the session decision for a login flow using synthetic verifier outcomes and a second factor. Never enter real credentials.

[Course](https://coders-hub.com/courses/cybersecurity-essentials) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/cybersecurity-essentials/projects/secure-login-system)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/cybersecurity-essentials/secure-login-system
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `cybersecurity-essentials/secure-login-system`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Verified | Both factors succeed on the first attempt. What is the outcome? | **Signed in** |
| Missing factor | The password is correct but the second factor is missing. What appears? | **Try again** |
| Cooldown | Five previous failures exhausted the budget. What appears even with valid factors? | **Wait** |

## How it works

1. **Login attempt** — Start with test outcomes from the identity provider.
2. **Rate limit** — Check the attempt budget before processing either factor.
3. **Verify factors** — Require both factors and use one failure message.
4. **Session action** — Rotate the session identifier only after successful verification.

**Try a change.** Add a clock to expire the cooldown and test the exact boundary.

<details>
<summary>Why rotate the session after login?</summary>

**To separate anonymous and authenticated sessions** — An anonymous identifier should not carry into an authenticated session.

</details>

## Companion exercise

`login.py`

Run python login.py in an environment with argon2-cffi installed. This standalone example uses a randomly generated test password, a simulated second factor and an in-memory session. Do not use the demo as a public authentication service.

## Try one change

Keep the password check successful and turn off the second factor. Check that the demo withholds the session.

[Read the documentation · OWASP · Multi-factor authentication](https://cheatsheetseries.owasp.org/cheatsheets/Multifactor_Authentication_Cheat_Sheet.html)

## Before shipping

- [ ] Test cooldown expiry using a controlled clock.
- [ ] Invalidate the old session after authentication and verify that it stays invalid.

## Related lessons

- [Passwords, Tokens & Secure Login](https://coders-hub.com/courses/cybersecurity-essentials/passwords-tokens-secure-login)
- [Production Security Checklist & Threat Modeling](https://coders-hub.com/courses/cybersecurity-essentials/security-checklist-for-shipping)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
