# Scheduled Playwright Monitoring

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=docker-kubernetes-modern-devops)

Turn scheduled browser checks into incident alerts and capture the first useful failure trace.

[Course](https://coders-hub.com/courses/docker-kubernetes-modern-devops) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/docker-kubernetes-modern-devops/projects/scheduled-playwright-monitoring)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/docker-kubernetes-modern-devops/scheduled-playwright-monitoring
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `docker-kubernetes-modern-devops/scheduled-playwright-monitoring`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 22 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Transient | One failure is followed by a pass. Has an incident opened? | **Quiet** |
| Persistent | Three consecutive checks fail. What is the current status? | **Incident** |
| Recovery | After two failures, the next check passes. What is the status? | **Recovered** |

## How it works

1. **Check history** — Use ordered pass and fail results from scheduled runs.
2. **Failure streak** — Reset consecutive failures after a successful check.
3. **Open incident** — Open one incident after two failures and record its trace name.
4. **Recovery** — Close only an open incident when a passing result arrives.

**Try a change.** Schedule the local fixture in CI and retain only failed traces.

<details>
<summary>Why retain a trace?</summary>

**To inspect the failing step** — The trace connects a failure to a browser action.

</details>

## Companion exercise

`monitor.py`

In a virtual environment run python -m pip install playwright and python -m playwright install chromium. Run python monitor.py to schedule three local checks, with an intentional failure on the second. Open trace-1.zip locally with playwright show-trace trace-1.zip.

## Try one change

Run three failures followed by a pass with retries disabled. Count the traces and identify the first recovery.

[Read the documentation · Playwright · Trace viewer](https://playwright.dev/docs/trace-viewer)

## Before shipping

- [ ] Retain a restricted trace for the first sustained failure.
- [ ] Distinguish retries within a check from consecutive scheduled failures.

## Related lessons

- [CI/CD with GitHub Actions & Container Registries](https://coders-hub.com/courses/docker-kubernetes-modern-devops/cicd-github-actions-container-registries)
- [Production Observability: Probes, Limits & Autoscaling](https://coders-hub.com/courses/docker-kubernetes-modern-devops/production-observability-probes-limits-autoscaling)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
