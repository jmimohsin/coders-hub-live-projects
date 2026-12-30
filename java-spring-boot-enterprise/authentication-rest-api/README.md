# Authentication REST API

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=java-spring-boot-enterprise)

Implement the authorization layer of a REST API. Compare anonymous, authenticated and privileged requests.

[Course](https://coders-hub.com/courses/java-spring-boot-enterprise) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/java-spring-boot-enterprise/projects/authentication-rest-api)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/java-spring-boot-enterprise/authentication-rest-api
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `java-spring-boot-enterprise/authentication-rest-api`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Anonymous | An unknown session requests the audit route. What status should it receive? | **401** |
| Member | A signed-in member requests an admin audit. What status applies? | **403** |
| Admin | A verified admin requests the audit endpoint. What status applies? | **200** |

## How it works

1. **HTTP request** — Take a session ID and a route from the request.
2. **Verify session** — Resolve a trusted test session instead of accepting a caller-supplied role.
3. **Check role** — Require administrator privileges for the audit endpoint.
4. **HTTP status** — Distinguish an unknown session from a valid session without permission.

**Try a change.** Replace fixture sessions with a Spring Security test principal and check each route.

<details>
<summary>Why can a signed-in member get 403?</summary>

**The route requires another permission** — Authentication and authorization answer different questions.

</details>

## Companion exercise

`Main.java`

Run java Main.java with JDK 17 or newer. The self-test starts a temporary loopback HTTP server, checks 401, 403 and 200 with synthetic bearer sessions, then shuts down. This is an authorization fixture, not a public identity provider.

## Try one change

Request the audit path with a regular account and then an expired session. Explain why the response changes from 403 to 401.

[Read the documentation · MDN · HTTP status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status)

## Before shipping

- [ ] Check anonymous and expired sessions separately from forbidden roles.
- [ ] Test that missing routes return 404 for authenticated requests.

## Related lessons

- [Building Production RESTful APIs with Spring MVC](https://coders-hub.com/courses/java-spring-boot-enterprise/building-production-rest-apis-spring-mvc)
- [Spring Security & Stateless JWT Authentication](https://coders-hub.com/courses/java-spring-boot-enterprise/spring-security-stateless-jwt-authentication)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
