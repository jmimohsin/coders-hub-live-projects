# Discord Slash Command Bot

**Full Project** · [More projects from this course](https://coders-hub.com/projects?course=python-mastery)

Build a /poll command that lets teammates change their minds without counting anyone twice.

[Python Mastery](https://coders-hub.com/courses/python-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the full project on Coders Hub](https://coders-hub.com/courses/python-mastery/projects/discord-slash-command-bot)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/python-mastery/discord-slash-command-bot
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `python-mastery/discord-slash-command-bot`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## How it works

/poll → Acknowledge → Vote by ID → Edit reply

1. Register the command in one test server. Only the supplied question is needed.
2. Defer the initial interaction before doing other work. A late response cannot rescue an expired interaction.
3. One dictionary per poll stores the latest choice for each user ID.
4. Serialize edits so an older tally cannot replace a newer one. Remove buttons after inactivity.

## Run from this directory

Use Python 3.11+ in a fresh folder. The offline replay and unit tests use no Discord account or third-party packages. Create a virtual environment with `python -m venv .venv`. Activate it with `.venv\Scripts\Activate.ps1` on Windows PowerShell or `source .venv/bin/activate` on macOS and Linux.

```sh
python main.py
python -m unittest -v
```

Yes 1 | No 0 → Yes 1 | No 1 → Yes 0 | No 2

## Optional live mode

Create a dedicated test application in the Discord Developer Portal. Install its bot in a server you manage with bot and applications.commands scopes and only the channel permissions to view and send messages. Use `.env.example` as a checklist. Export `DISCORD_TOKEN` and the numeric `GUILD_ID` in the current shell. Python does not load this file automatically.

```sh
python -m pip install -r requirements.txt
python main.py --live
```

In the test server try /poll with a short question. Guild sync replaces this application’s command list there.

Keep one gateway client running. This poll uses no message content intent and suppresses mentions. Buttons expire after 60 seconds of inactivity. Votes are in memory and are lost on restart. Use a private test channel and avoid sensitive questions.

Keep tokens out of source, screenshots and logs. If startup fails, verify the environment variable names and permissions without printing credentials. Rotate any exposed token.

[Official reference](https://discord.com/developers/docs/interactions/receiving-and-responding)

### Verify the command before inviting testers

Check the bot and applications.commands scopes in a test server. Confirm the bot can see the intended channel and send messages there. Defer the interaction before slow work, then edit the original response. Compare an immediate response with a delayed acknowledgement in the browser lab. See [Discord interaction responses](https://docs.discord.com/developers/interactions/receiving-and-responding).

## Try one change

Cast a Yes vote and then a No vote with the same user ID. Verify that the total number of voters stays at one.

[Read the documentation · Discord · Interaction responses](https://discord.com/developers/docs/interactions/receiving-and-responding)

## Before shipping

- [ ] Sync commands in a test server and limit the bot to the permissions it needs.
- [ ] Change one vote and confirm the tally still counts that user once.
- [ ] Let the poll expire and check that a late click cannot change the result.

## Related lessons

- [Files, APIs and Automation](https://coders-hub.com/courses/python-mastery/files-apis-automation-scripts)
- [Testing and Shipping](https://coders-hub.com/courses/python-mastery/packaging-testing-shipping-production)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
