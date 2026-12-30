# Secure Login System

**Full Project** · ~60 min · [More projects from this course](https://coders-hub.com/projects?course=cybersecurity-essentials)

Build a terminal login with a temporary password, simulated code delivery, expiring sessions and logout. Use only generated credentials.

[Course](https://coders-hub.com/courses/cybersecurity-essentials) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the project on Coders Hub](https://coders-hub.com/courses/cybersecurity-essentials/projects/secure-login-system)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/cybersecurity-essentials/secure-login-system
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `cybersecurity-essentials/secure-login-system`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the full project

Use Node.js 24 from the extracted project folder. Keep the `build` directory alongside `main.mjs` and `test.mjs`. No npm install or online account is needed.

```sh
node --test build/test.mjs
node build/app.mjs demo
```

The demo prints Access denied, Welcome, Ada and Access denied in order.

### Try it yourself

Enter profile, then login. Copy the temporary password and the code from the simulated inbox. Try profile again, then logout, profile and quit.

```sh
node build/app.mjs play
```

### Follow the code

1. **Enroll a temporary user** in `build/accounts.mjs`. Trace a generated password through the salted scrypt check. The account lasts for one process. Two launches should print different passwords in play mode.
2. **Limit failed attempts** in `build/session.mjs`. A failed password or code consumes an attempt. The fifth failure starts a one-minute pause. Find where the pause expires.
3. **Consume one challenge** in `build/session.mjs`. Starting again replaces the pending challenge. Each code has one attempt and a 30-second deadline. Try a wrong code and start a fresh login.
4. **Open a session** in `build/app.mjs`. Inspect the profile before login, after login and after logout. The old token must stop working when the session ends.
5. **Advance the clock** in `build/test.mjs`. Inject a clock to check expiry without waiting five minutes. Compare the lock at 59,999 and 60,000 milliseconds.

### Deployment boundary

The password and code appear in the same terminal. This teaches session state and offers no independent second factor. Keep it offline. Use a managed identity provider for a public deployment.

## Run the browser model locally

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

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
