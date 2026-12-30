# Cloud Cost Alert System

**Interactive Lab** · [More projects from this course](https://coders-hub.com/projects?course=aws-cloud-architecture)

Forecast month-end spend from daily costs and send a single alert per budget period.

[Course](https://coders-hub.com/courses/aws-cloud-architecture) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the interactive lab on Coders Hub](https://coders-hub.com/courses/aws-cloud-architecture/projects/cloud-cost-alert-system)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/aws-cloud-architecture/cloud-cost-alert-system
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `aws-cloud-architecture/cloud-cost-alert-system`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## Run the examples

Use Node.js 24 or newer. Open a terminal in the extracted folder beside `main.mjs` and `test.mjs`.

```sh
node test.mjs
```

This command checks the sample cases locally. It requires no accounts, API keys or package installation.

| Example | Predict before running | Expected result |
| :--- | :--- | :--- |
| Threshold | Ten dollars per day for 30 days meets the $300 threshold for the first time. What fires? | **Alert** |
| Normal | A daily average of $5.50 projects to $165 against $300. What is the status? | **Within budget** |
| Already sent | An over-budget forecast already triggered this month’s alert. What happens next? | **Suppressed** |

## How it works

1. **Daily spend** — Use only complete days and a budget in the same currency.
2. **Forecast costs** — Project the average daily cost over this billing cycle.
3. **Check budget** — Trigger at the budget threshold even on an exact match.
4. **Alert decision** — Suppress repeated alerts until the period changes.

**Try a change.** Compare the linear forecast with a seven-day moving average.

<details>
<summary>Which key prevents duplicate monthly alerts?</summary>

**Account, month and threshold** — A new execution still belongs to the same budget period.

</details>

## Companion exercise

`handler.mjs`

Use handler.mjs beside main.mjs in a Node.js Lambda. Invoke with a daily-cost example and pass the returned alert to a separate notification step. Persist the sent flag by budget period after delivery.

## Try one change

Set the budget equal to the forecast. Set sent to true and repeat the calculation and count new alerts.

[Read the documentation · AWS · Budget notifications](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-create.html)

## Before shipping

- [ ] Mark missing billing data separately from zero spend.
- [ ] Deduplicate alerts by account and budget period.

## Related lessons

- [Serverless Computing with AWS Lambda & API Gateway](https://coders-hub.com/courses/aws-cloud-architecture/serverless-computing-aws-lambda-api-gateway)
- [CloudWatch, Logging & Production Observability](https://coders-hub.com/courses/aws-cloud-architecture/cloudwatch-logging-production-observability)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
