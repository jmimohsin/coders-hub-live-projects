# Coders Hub Live Projects

**18 Full Projects · 30 Interactive Labs · 16 free courses**

[Gold Project Acceptance Checklist](./GOLD-PROJECT-ACCEPTANCE.md) · See how we review the lessons, downloadable code and browser experience.

[Browse all 48 practice projects](https://coders-hub.com/projects) by course, format or completion status. Share the filtered URL with a study group. Each learner sees their own progress in their browser. The 18 Full Projects include three Python builds, one Java backend and 14 Node.js builds with setup guides and tests. Interactive Labs pair a focused browser simulation with runnable local examples and a companion exercise.

Pick a project, run its smallest working example, then change one input and see whether the tests still pass. Each folder stands on its own and links back to the [Coders Hub courses](https://coders-hub.com/courses) that teach the underlying ideas.

[Download one project](#download-one-project) · [Quick start](#quick-start) · [Project directory](#project-directory) · [Troubleshooting](#troubleshooting)

## Pick a starting point

| I want to… | Open a filtered view | First experiment |
| --- | --- | --- |
| Build a bot or automate a browser | [3 Python builds](https://coders-hub.com/projects?course=python-mastery) | Replay a Telegram outage offline and count alerts. |
| Practice a release decision | [DevOps labs](https://coders-hub.com/projects?course=docker-kubernetes-modern-devops) | Turn off **Tests passed** on an approved build and check whether it can ship. |
| Compare two algorithms | [DSA labs](https://coders-hub.com/projects?course=dsa-coding-interview-prep) | Trace an eviction in the LRU cache, then compare it with shortest-path selection. |
| Debug an AI response | [Evaluation labs](https://coders-hub.com/projects?course=llm-evals-guardrails-engineering) | Move the evidence out of the top results and distinguish a retrieval miss from an incorrect citation. |

## How to practice

1. **Predict** the result of one example before running it in the [interactive labs](https://coders-hub.com/projects?format=lab).
2. **Repair** the starter on the project page. Check each change separately. Open the hint before revealing the solution.
3. **Run** the local tests using the commands below. The downloaded code is a working reference. The intentionally broken starter lives on the website.
4. **Try one change** from the folder README, then add a regression test and work through **Before shipping**. Each folder links to primary documentation and related chapters.

## Download one project

You can get a single project without cloning this repository or downloading the whole branch.

1. Choose a **project folder** in the [directory](#project-directory). Copy its GitHub URL from the address bar or the copyable block in its README.
2. Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader).
3. Paste the folder link into **GitHub URL** and select **Inspect repository**.
4. Check that **Folder path** matches the project you picked. Keep its files selected and choose **Download selected ZIP**. **Whole branch ZIP** includes all 48 projects.
5. Extract the archive and open a terminal in the directory containing the project's README.

Try it with the Telegram Alert Bot. Use the copy button in the corner of this block.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/python-mastery/telegram-alert-bot
```

This repository is public. Leave the token field empty. A project URL contains `/tree/main/` and ends with the folder name. A link containing `/blob/` points to just one file.

## Quick start

[Project tests on GitHub Actions](https://github.com/jmimohsin/coders-hub-live-projects/actions/workflows/projects.yml) run on pushes and pull requests. They cover 45 Node.js labs, 14 Node.js builds, three Python suites and the Java Orders API.

<details>
<summary>Run all 63 suites from a full checkout</summary>

Use Node.js 24, Python 3.12 in a virtual environment and JDK 17. From the repository root, prepare the PDF reader and Chromium.

```sh
npm install --prefix generative-ai-llm-engineering/chat-with-your-pdfs/build --no-save --ignore-scripts pdfjs-dist@5.4.624
python -m pip install -r python-mastery/playwright-browser-automation/requirements.txt
python -m playwright install chromium
```

Set `RUN_BROWSER_TESTS=1` with `export RUN_BROWSER_TESTS=1` on macOS or Linux, or `$env:RUN_BROWSER_TESTS="1"` in PowerShell. Then run `python .github/test_projects.py`. Without the variable, the two Chromium tests are skipped. CI includes both.

</details>

| If you want to… | Start here | What you need |
| :--- | :--- | :--- |
| Build a bot without creating an account | [Telegram Alert Bot](./python-mastery/telegram-alert-bot) | Python 3.11+ |
| See an algorithm make a decision | [Interactive Route Planner](./dsa-coding-interview-prep/interactive-route-planner) | Node.js 24+ |
| Practice database transactions | [Inventory Management System](./sql-relational-database-mastery/inventory-management-system) | SQLite for the SQL script |
| Diagnose a flaky UI | [Playwright Browser Automation](./python-mastery/playwright-browser-automation) | Python 3.11+, Playwright and Chromium |

### Python projects

From either bot folder, run the offline demonstration and its tests.

```sh
python main.py
python -m unittest -v
```

The Telegram example reports one outage and one recovery. A repeated failure stays quiet. The Discord example changes a vote and shows the updated tally. Live bot connections require explicit setup and the `--live` flag.

For Playwright, follow the [browser setup](./python-mastery/playwright-browser-automation#run-from-this-directory) first. Its checkout page is a local fixture.

### Local application builds

[Browse all 18 Full Projects](https://coders-hub.com/projects?format=full). Every course has a full build. Use JDK 17+ for Order Management Backend and Node.js 24 for the other builds below. Run \`node --version\` before starting. Each Node full build declares its required version in \`package.json\`. After setup, \`npm test\` runs both its example and build suites. The React and PDF projects list a one-time npm setup in their READMEs. For the Node.js builds, run `node --test build/test.mjs` and `node build/app.mjs demo`. Then follow its README for the interactive exercise.

- [Scalable URL Shortener](./system-design-api-architecture/scalable-url-shortener) — Create expiring short links and track redirects in a local SQLite registry.
- [Secure Login System](./cybersecurity-essentials/secure-login-system) — Test password checks, one-time codes and session rotation in a local terminal.
- [E-commerce Database](./sql-relational-database-mastery/e-commerce-database) — Build transactional checkout, retry orders safely and reconcile stock after refunds.
- [Automated CI/CD Pipeline](./docker-kubernetes-modern-devops/automated-ci-cd-pipeline) — Stage a tested HTML release, approve its exact build ID and rehearse rollback.
- [Approval-Based Chat Bot](./ai-agents-mcp-architecture/approval-based-chat-bot) — Approve message revisions, invalidate stale decisions and inspect a local delivery log.

- [AI Chat Interface](./full-stack-react-internals/ai-chat-interface) — Stream offline replies in React and cancel a turn without losing chat history.
- [Chat with Your PDFs](./generative-ai-llm-engineering/chat-with-your-pdfs) — Search a local PDF and cite the page behind each matching passage.
- [Fraud Detection Model](./machine-learning-foundations/fraud-detection-model) — Train a logistic classifier and compare false alarms with missed cases.
- [Order Management Backend](./java-spring-boot-enterprise/order-management-backend) — Run a Java order API with retry-safe payments, shipment and refunds.
- [Automated KPI Reporting](./data-analytics-business-intelligence/automated-kpi-reporting) — Create a weekly signup report that flags missing days and stale data.
- [Automated ETL Pipeline](./data-engineering-modern-stack/automated-etl-pipeline) — Load sales into SQLite, inspect rejected rows and retry corrected batches.
- [LRU Cache Implementation](./dsa-coding-interview-prep/lru-cache-implementation) — Build a linked-list LRU cache and measure hits across request traces.
- [AI Answer Quality Dashboard](./llm-evals-guardrails-engineering/ai-answer-quality-dashboard) — Compare two sets of answers and inspect regressions by segment.
- [Serverless File-Sharing App](./aws-cloud-architecture/serverless-file-sharing-app) — Issue expiring one-use file grants with a local Lambda-style handler.
- [Memory-Safe Ring Buffer](./anthropic-rattle-mastery/memory-safe-ring-buffer) — Check a circular queue against a FIFO model and replay failing traces.

### Browser models and Interactive Labs

Each of the 45 JavaScript folders contains a runnable JavaScript model of the core idea. From one folder, run the sample cases with Node.js 24 or newer.

```sh
node test.mjs
```

To replay your own inputs, copy the JSON from **Inspect or edit input** into a local file named `input.json` beside `main.mjs`. Use sample data and keep private files out of Git.

```sh
node --input-type=module -e "import { run } from './main.mjs'; import { readFileSync } from 'node:fs'; console.log(await run(JSON.parse(readFileSync('input.json','utf8'))))"
```

No npm installation or account is required for this command. For example, the [route planner](./dsa-coding-interview-prep/interactive-route-planner) finds a path costing **5** via B when the direct road costs **9**. Change the direct cost to **4** in `main.mjs`, predict the new route, then rerun the test. The failed assertion tells you which expected result needs review.

| File | Purpose |
| :--- | :--- |
| `main.mjs` | The decision logic, inputs and expected results |
| `test.mjs` | Local assertions for the examples, boundary cases and regressions |
| `lesson.json` | The guided exercise, prediction prompts, experiment and documentation link used by Coders Hub |
| Companion files | A second way to explore the project, such as a SQLite script, Java app, React component, HTML report generator or local server |
| `README.md` | Setup, expected outputs, related lessons and an extension task |

Read the **Companion exercise** in each folder for additional dependencies. The examples use sample data. Cloud adapters require your own configuration. Model exercises can optionally call a local model. The Rattle projects include bounded tests and draft contracts for study. They do not carry a formal verification verdict.

## Project directory

[Apps and APIs](#apps-and-apis) · [Data and algorithms](#data-and-algorithms) · [AI systems](#ai-systems) · [Infrastructure and reliability](#infrastructure-and-reliability)

### Apps and APIs

| Course | Project folder | What you’ll build or test |
| :--- | :--- | :--- |
| [Python Mastery](https://coders-hub.com/courses/python-mastery) | [Telegram Alert Bot](./python-mastery/telegram-alert-bot) | Send one alert per outage and another on recovery. |
| [Python Mastery](https://coders-hub.com/courses/python-mastery) | [Discord Slash Command Bot](./python-mastery/discord-slash-command-bot) | Change a poll vote without counting the same voter twice. |
| [Python Mastery](https://coders-hub.com/courses/python-mastery) | [Playwright Browser Automation](./python-mastery/playwright-browser-automation) | Test a checkout and inspect a failing browser trace. |
| [Full-Stack React](https://coders-hub.com/courses/full-stack-react-internals) | [SaaS Admin Dashboard](./full-stack-react-internals/saas-admin-dashboard) | Calculate workspace seat usage. |
| [Full-Stack React](https://coders-hub.com/courses/full-stack-react-internals) | [Real-Time Kanban Board](./full-stack-react-internals/real-time-kanban-board) | Ignore stale task moves across browser tabs. |
| [Full-Stack React](https://coders-hub.com/courses/full-stack-react-internals) | [AI Chat Interface](./full-stack-react-internals/ai-chat-interface) | Stream a recorded reply and cancel obsolete work. |
| [Java & Spring Boot](https://coders-hub.com/courses/java-spring-boot-enterprise) | [Authentication REST API](./java-spring-boot-enterprise/authentication-rest-api) | Distinguish missing sessions from missing permissions. |
| [Java & Spring Boot](https://coders-hub.com/courses/java-spring-boot-enterprise) | [Order Management Backend](./java-spring-boot-enterprise/order-management-backend) | Reject illegal transitions in an order lifecycle. |
| [Java & Spring Boot](https://coders-hub.com/courses/java-spring-boot-enterprise) | [Payment Processing Sandbox](./java-spring-boot-enterprise/payment-processing-sandbox) | Deduplicate concurrent charges using synthetic receipts. |
| [System Design & API Architecture](https://coders-hub.com/courses/system-design-api-architecture) | [Scalable URL Shortener](./system-design-api-architecture/scalable-url-shortener) | Resolve aliases and preserve the first mapping on collision. |
| [System Design & API Architecture](https://coders-hub.com/courses/system-design-api-architecture) | [Webhook Delivery Platform](./system-design-api-architecture/webhook-delivery-platform) | Retry transient errors and isolate exhausted events. |
| [System Design & API Architecture](https://coders-hub.com/courses/system-design-api-architecture) | [Real-Time Notification Service](./system-design-api-architecture/real-time-notification-service) | Replay only unseen events after reconnecting. |

### Data and algorithms

| Course | Project folder | What you’ll build or test |
| :--- | :--- | :--- |
| [Data Analytics & Business Intelligence](https://coders-hub.com/courses/data-analytics-business-intelligence) | [E-commerce Sales Dashboard](./data-analytics-business-intelligence/e-commerce-sales-dashboard) | Reconcile paid orders, refunds and average order value. |
| [Data Analytics & Business Intelligence](https://coders-hub.com/courses/data-analytics-business-intelligence) | [Customer Churn Analysis](./data-analytics-business-intelligence/customer-churn-analysis) | Measure churn against the opening cohort. |
| [Data Analytics & Business Intelligence](https://coders-hub.com/courses/data-analytics-business-intelligence) | [Automated KPI Reporting](./data-analytics-business-intelligence/automated-kpi-reporting) | Distinguish a missing day from a zero. |
| [SQL & Relational Database Mastery](https://coders-hub.com/courses/sql-relational-database-mastery) | [E-commerce Database](./sql-relational-database-mastery/e-commerce-database) | Join orders and lines without counting void sales. |
| [SQL & Relational Database Mastery](https://coders-hub.com/courses/sql-relational-database-mastery) | [Subscription Revenue Analytics](./sql-relational-database-mastery/subscription-revenue-analytics) | Turn annual contracts into monthly recurring revenue. |
| [SQL & Relational Database Mastery](https://coders-hub.com/courses/sql-relational-database-mastery) | [Inventory Management System](./sql-relational-database-mastery/inventory-management-system) | Reserve the final unit and handle a repeated request. |
| [Data Engineering](https://coders-hub.com/courses/data-engineering-modern-stack) | [Automated ETL Pipeline](./data-engineering-modern-stack/automated-etl-pipeline) | Clean decimal amounts and replay a sales batch safely. |
| [Data Engineering](https://coders-hub.com/courses/data-engineering-modern-stack) | [Real-Time Event Dashboard](./data-engineering-modern-stack/real-time-event-dashboard) | Deduplicate events inside a rolling time window. |
| [Data Engineering](https://coders-hub.com/courses/data-engineering-modern-stack) | [Data Quality Monitor](./data-engineering-modern-stack/data-quality-monitor) | Keep invalid rows out of a customer dataset. |
| [DSA Interview Mastery](https://coders-hub.com/courses/dsa-coding-interview-prep) | [Autocomplete Search Engine](./dsa-coding-interview-prep/autocomplete-search-engine) | Rank prefix matches with a trie. |
| [DSA Interview Mastery](https://coders-hub.com/courses/dsa-coding-interview-prep) | [Interactive Route Planner](./dsa-coding-interview-prep/interactive-route-planner) | Find a lowest-cost path in a weighted network. |
| [DSA Interview Mastery](https://coders-hub.com/courses/dsa-coding-interview-prep) | [LRU Cache Implementation](./dsa-coding-interview-prep/lru-cache-implementation) | Trace hits and evictions in a bounded cache. |

### AI systems

| Course | Project folder | What you’ll build or test |
| :--- | :--- | :--- |
| [Generative AI & LLM Engineering](https://coders-hub.com/courses/generative-ai-llm-engineering) | [Chat with Your PDFs](./generative-ai-llm-engineering/chat-with-your-pdfs) | Rank page text and cite a matching passage. |
| [Generative AI & LLM Engineering](https://coders-hub.com/courses/generative-ai-llm-engineering) | [AI Meeting Summarizer](./generative-ai-llm-engineering/ai-meeting-summarizer) | Extract decisions and flag tasks without owners. |
| [Generative AI & LLM Engineering](https://coders-hub.com/courses/generative-ai-llm-engineering) | [Multi-Model AI Assistant](./generative-ai-llm-engineering/multi-model-ai-assistant) | Route prompts by context, deadline and cost. |
| [Machine Learning](https://coders-hub.com/courses/machine-learning-foundations) | [House Price Predictor](./machine-learning-foundations/house-price-predictor) | Fit a line and flag predictions beyond the training range. |
| [Machine Learning](https://coders-hub.com/courses/machine-learning-foundations) | [Fraud Detection Model](./machine-learning-foundations/fraud-detection-model) | Compare missed cases and false alarms at different thresholds. |
| [Machine Learning](https://coders-hub.com/courses/machine-learning-foundations) | [Recommendation Engine](./machine-learning-foundations/recommendation-engine) | Rank unseen titles and show which tags matched. |
| [AI Agents & MCP](https://coders-hub.com/courses/ai-agents-mcp-architecture) | [Personal Research Agent](./ai-agents-mcp-architecture/personal-research-agent) | Collect citations within a document budget. |
| [AI Agents & MCP](https://coders-hub.com/courses/ai-agents-mcp-architecture) | [Approval-Based Chat Bot](./ai-agents-mcp-architecture/approval-based-chat-bot) | Invalidate approval when a draft changes. |
| [AI Agents & MCP](https://coders-hub.com/courses/ai-agents-mcp-architecture) | [Multi-Tool Workflow Assistant](./ai-agents-mcp-architecture/multi-tool-workflow-assistant) | Validate a product lookup before calculating a quote. |
| [LLM Evaluation & Guardrails](https://coders-hub.com/courses/llm-evals-guardrails-engineering) | [AI Answer Quality Dashboard](./llm-evals-guardrails-engineering/ai-answer-quality-dashboard) | Compare exact-match scores and failed segments. |
| [LLM Evaluation & Guardrails](https://coders-hub.com/courses/llm-evals-guardrails-engineering) | [RAG Evaluation Pipeline](./llm-evals-guardrails-engineering/rag-evaluation-pipeline) | Separate retrieval misses from citation errors. |
| [LLM Evaluation & Guardrails](https://coders-hub.com/courses/llm-evals-guardrails-engineering) | [Automated AI Release Gate](./llm-evals-guardrails-engineering/automated-ai-release-gate) | Block regressions, safety failures and slow candidates. |

### Infrastructure and reliability

| Course | Project folder | What you’ll build or test |
| :--- | :--- | :--- |
| [AWS & Cloud Architecture](https://coders-hub.com/courses/aws-cloud-architecture) | [Serverless Image Processor](./aws-cloud-architecture/serverless-image-processor) | Downsample an image and prevent recursive processing. |
| [AWS & Cloud Architecture](https://coders-hub.com/courses/aws-cloud-architecture) | [Cloud Cost Alert System](./aws-cloud-architecture/cloud-cost-alert-system) | Forecast monthly spend and suppress duplicate alerts. |
| [AWS & Cloud Architecture](https://coders-hub.com/courses/aws-cloud-architecture) | [Serverless File-Sharing App](./aws-cloud-architecture/serverless-file-sharing-app) | Check who can receive a time-limited object link. |
| [Cybersecurity for Developers](https://coders-hub.com/courses/cybersecurity-essentials) | [Secure Login System](./cybersecurity-essentials/secure-login-system) | Combine attempt limits, factor checks and session rotation. |
| [Cybersecurity for Developers](https://coders-hub.com/courses/cybersecurity-essentials) | [Webhook Signature Verifier](./cybersecurity-essentials/webhook-signature-verifier) | Verify the exact signed bytes and reject stale events. |
| [Cybersecurity for Developers](https://coders-hub.com/courses/cybersecurity-essentials) | [Secure File Upload Service](./cybersecurity-essentials/secure-file-upload-service) | Keep text uploads in private quarantine. |
| [Docker, Kubernetes & DevOps](https://coders-hub.com/courses/docker-kubernetes-modern-devops) | [Automated CI/CD Pipeline](./docker-kubernetes-modern-devops/automated-ci-cd-pipeline) | Promote only the revision that passed checks. |
| [Docker, Kubernetes & DevOps](https://coders-hub.com/courses/docker-kubernetes-modern-devops) | [Scheduled Playwright Monitoring](./docker-kubernetes-modern-devops/scheduled-playwright-monitoring) | Schedule browser checks and keep failure traces. |
| [Docker, Kubernetes & DevOps](https://coders-hub.com/courses/docker-kubernetes-modern-devops) | [Kubernetes Deployment Dashboard](./docker-kubernetes-modern-devops/kubernetes-deployment-dashboard) | Distinguish updated pods from available old replicas. |
| [Anthropic Rattle](https://coders-hub.com/courses/anthropic-rattle-mastery) | [Verified Retry Policy](./anthropic-rattle-mastery/verified-retry-policy) | Find the first byte that wraps when doubled. |
| [Anthropic Rattle](https://coders-hub.com/courses/anthropic-rattle-mastery) | [Memory-Safe Ring Buffer](./anthropic-rattle-mastery/memory-safe-ring-buffer) | Compare circular storage against a reference queue. |
| [Anthropic Rattle](https://coders-hub.com/courses/anthropic-rattle-mastery) | [Verified Inventory Counter](./anthropic-rattle-mastery/verified-inventory-counter) | Preserve inventory on a rejected adjustment. |

## Troubleshooting

| Symptom | What to check |
| :--- | :--- |
| The download contains every course | Copy the project folder URL again and choose **Download selected ZIP** after inspection. |
| A file or module is missing | Extract the complete project folder, including the test file. Run commands beside the project's README. |
| The download tool reports a GitHub rate limit | Wait for the displayed reset time or use the Git option below. |
| A test fails after an edit | Compare the actual value with the expected result. Restore the original fixture to isolate the change. |
| The example works locally but the live service does not | Check the companion setup, account permissions and environment variable names. Keep secrets out of logs and issues. |

<details>
<summary>Get a single project with Git instead</summary>

Replace the last path with any project folder listed above.

```sh
git clone --filter=blob:none --sparse https://github.com/jmimohsin/coders-hub-live-projects.git
cd coders-hub-live-projects
git sparse-checkout set python-mastery/telegram-alert-bot
cd python-mastery/telegram-alert-bot
```

</details>

## Build your own version

Keep the original tests, add one edge case and document the result with synthetic data. Use a private test environment for live integrations. Never commit credentials, real customer records or browser traces containing personal data.

Projects are optional. Your chapter progress and certificate eligibility remain separate. For a guided explanation, follow the lesson links in each project folder.

[Explore Coders Hub](https://coders-hub.com/) · [Browse free courses](https://coders-hub.com/courses) · [Download a project folder](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader)

## Support the projects

If a project helped you learn something, star the repository or share the folder with another learner. When reporting a problem, include the project name, the command you ran and the result you expected. Remove secrets and private data first.

**[☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)** · [Report an issue](https://github.com/jmimohsin/coders-hub-live-projects/issues) · [Support Coders Hub](https://coders-hub.com/support)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/)
