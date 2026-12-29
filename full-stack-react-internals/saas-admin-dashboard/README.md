# SaaS Admin Dashboard

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=full-stack-react-internals)

Build a tenant-scoped seat dashboard. Compare active members with purchased seats without leaking another workspace’s totals.

[Course](https://coders-hub.com/courses/full-stack-react-internals) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/full-stack-react-internals/projects/saas-admin-dashboard)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/full-stack-react-internals/saas-admin-dashboard
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `full-stack-react-internals/saas-admin-dashboard`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Team A | A two-seat workspace has one active member and one invitation. How many seats remain? | **1** |
| Team B | A two-seat workspace has two active members. How many seats remain? | **0** |
| Team C | A new two-seat workspace has no members. What is its free capacity? | **2** |

## How it works

1. **Workspace** — Choose a workspace, membership rows and seat limit.
2. **Scope members** — Filter by workspace before calculating any metric.
3. **Active seats** — Pending invitations do not consume a seat in this policy.
4. **Seat balance** — Surface an overage separately from remaining seats.

**Try a change.** Add a search field that filters names without changing the billing totals.

<details>
<summary>Where must tenant access be enforced?</summary>

**On the server before returning records** — Client-side filtering cannot hide data already delivered.

</details>

## Companion exercise

`App.jsx`

In a React project with JSX support, put App.jsx and main.mjs together in src and render the default App component. Switch between workspaces and compare occupied seats with available seats.

## Try one change

Filter by role until only one person appears. Compare the visible row count with the number of seats used by the whole team.

[Read the documentation · React · Thinking in React](https://react.dev/learn/thinking-in-react)

## Before shipping

- [ ] Enforce tenant scope on the server before filtering.
- [ ] Reconcile billing with active seats even on an empty search page.

## Related lessons

- [How React Updates the Screen with useState](https://coders-hub.com/courses/full-stack-react-internals/modern-javascript-typescript-react)
- [Data Fetching, Race Conditions & Custom Hooks](https://coders-hub.com/courses/full-stack-react-internals/data-fetching-race-conditions-custom-hooks)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
