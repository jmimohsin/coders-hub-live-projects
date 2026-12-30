# Telegram Alert Bot

**Full Project** · ~60 min · [More projects from this course](https://coders-hub.com/projects?course=python-mastery)

Monitor a health URL and send one Telegram alert when it fails and another when it recovers.

[Python Mastery](https://coders-hub.com/courses/python-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the full project on Coders Hub](https://coders-hub.com/courses/python-mastery/projects/telegram-alert-bot)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/python-mastery/telegram-alert-bot
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `python-mastery/telegram-alert-bot`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## How it works

Health check → State change → Telegram API → Chat

1. Check one HTTPS health endpoint you control. A 2xx response counts as healthy.
2. Compare the new reading with the last saved state. Repeated failures stay quiet.
3. Send a message only when the state changes. If Telegram returns 429, respect its retry delay.
4. Save the new state after delivery. A restart can now recognize an ongoing incident.

## Run from this directory

Use Python 3.11+ in a fresh folder. The monitor uses only the standard library. Start with the offline replay. Create a virtual environment with `python -m venv .venv`. Activate it with `.venv\Scripts\Activate.ps1` on Windows PowerShell or `source .venv/bin/activate` on macOS and Linux.

```sh
python main.py
python -m unittest -v
```

up No alert → down Outage detected → down No alert → up Service recovered

## Optional live mode

Create a dedicated bot with @BotFather and start a private chat with it. Obtain your chat ID from a trusted local Bot API client. Set BOT_TOKEN, CHAT_ID and MONITOR_URL in your local environment. Use an HTTPS health endpoint you own, with no private values in its URL. Start with python main.py --live. Stop with Ctrl+C.

The first live check creates `monitor-state.json` automatically after any required alert succeeds. Offline replay never writes it. Run one worker and keep `monitor-state.json` beside `main.py` on persistent storage. Missing or invalid retry delays default to 30 seconds. A delay over five minutes stops the worker so you can review it before restarting. Each check waits 60 seconds after the previous cycle. A delivery error stops the worker so a supervisor can flag it. A crash after delivery but before saving can repeat an alert. Test restarts before using a real service.

Keep tokens out of source, screenshots and logs. If startup fails, verify the environment variable names and permissions without printing credentials. Rotate any exposed token.

[Official reference](https://core.telegram.org/bots/api#sendmessage)

### Check the retry budget

Use `.env.example` as a private checklist. The script reads environment variables and does not load this file automatically. Never put real tokens into the tracked example.

Run `python -m unittest -v` to replay two rate limits followed by success. The fake clock records each requested wait. A permanent error stops the loop. [Telegram response parameters](https://core.telegram.org/bots/api#responseparameters) explain the retry field.

## Try one change

Repeat the down state three times before recovery. Count messages separately from health checks.

[Read the documentation · Telegram · Sending messages](https://core.telegram.org/bots/api#sendmessage)

## Before shipping

- [ ] Replay two failures and a recovery. Confirm one outage message and one recovery message.
- [ ] Restart with the saved state intact and verify that an ongoing outage stays quiet.
- [ ] Use a private test chat and keep the bot token out of logs and tracked files.

## Related lessons

- [Files, APIs and Automation](https://coders-hub.com/courses/python-mastery/files-apis-automation-scripts)
- [Testing and Shipping](https://coders-hub.com/courses/python-mastery/packaging-testing-shipping-production)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
