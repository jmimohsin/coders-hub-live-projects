# Playwright Browser Automation

**Full Project** · [More projects from this course](https://coders-hub.com/projects?course=python-mastery)

Test a local checkout in Chromium, survive a layout change and capture evidence when the order fails.

[Python Mastery](https://coders-hub.com/courses/python-mastery) · [All 48 projects](https://github.com/jmimohsin/coders-hub-live-projects#project-directory)

[Open the full project on Coders Hub](https://coders-hub.com/courses/python-mastery/projects/playwright-browser-automation)

## Download just this project

Copy this folder URL.

```text
https://github.com/jmimohsin/coders-hub-live-projects/tree/main/python-mastery/playwright-browser-automation
```

Open the [Coders Hub GitHub Branch & Subfolder Downloader](https://coders-hub.com/tools/dev-utils/github-branch-folder-downloader), paste the URL into **GitHub URL** and choose **Inspect repository**. Check that **Folder path** is `python-mastery/playwright-browser-automation`. Keep all files in this folder selected, click **Download selected ZIP** and extract the archive. Leave the token field empty for this public repository.

## How it works

Test page → Find button → Wait for status → Save evidence

1. Load the built-in practice shop. No live storefront, account or payment is involved.
2. Find Place order by accessible role and name, even when a wrapper moves it deeper.
3. Click once and let the assertion retry while the receipt updates.
4. If the expected confirmation never appears, keep the failure screenshot and trace.

## Run from this directory

Run `python -m unittest -v` offline first. Two integration tests stay skipped until you install the browser and set `RUN_BROWSER_TESTS=1` in your shell. Use `$env:RUN_BROWSER_TESTS="1"` in PowerShell or `export RUN_BROWSER_TESTS=1` on macOS and Linux. Then repeat the test command. Failure evidence goes into `artifacts/` beside `main.py` and replaces previous evidence.

Use Python 3.11+ in a fresh virtual environment. Install Playwright and its Chromium runtime. The local fixture is included in main.py. Create a virtual environment with `python -m venv .venv`. Activate it with `.venv\Scripts\Activate.ps1` on Windows PowerShell or `source .venv/bin/activate` on macOS and Linux.

```sh
python -m pip install -r requirements.txt
python -m playwright install chromium
python main.py
python main.py wrapped
python -m unittest -v
```

Both layouts print PASS: Order confirmed. The opt-in browser suite also checks an intentional failure. The offline suite checks the fixture and locator without launching a browser.

## Inspect a failed run

Run python main.py broken to trigger the expected nonzero exit. Inspect artifacts/failure.png and run python -m playwright show-trace artifacts/trace.zip locally. Compare the pending text with the expected confirmation. Then rerun python main.py wrapped. If you use an installed Edge browser, add --channel msedge to the main.py commands.

In CI, install Chromium with its system dependencies, run the tests and keep failure artifacts briefly with restricted access. A trace can contain page data. Only automate sites you own or have permission to test. Never repeat a real payment as a retry strategy.

If Chromium is missing, run the browser install command using the same virtual environment.

[Official reference](https://playwright.dev/python-mastery/docs/intro)

### Diagnose a failed CI run

1. Run `python main.py broken` and keep its nonzero exit status.
2. Save `artifacts/failure.png` and `artifacts/trace.zip` from that run with restricted access and short retention.
3. Run `python -m playwright show-trace artifacts/trace.zip`. In the [trace viewer](https://playwright.dev/python/docs/trace-viewer), compare the click snapshot with the failed status assertion. The receipt is pending even though the click succeeded.
4. Rerun the wrapped fixture to confirm that changing the wrapper alone leaves the role locator intact.

## Try one change

Run the wrapped checkout before the broken one. Use the trace to decide whether the failure came from finding the button or waiting for confirmation.

[Read the documentation · Playwright · Python getting started](https://playwright.dev/python/docs/intro)

## Before shipping

- [ ] Run the wrapped checkout and confirm the button still works after the layout change.
- [ ] Run the broken fixture and verify that CI reports a failure and captures a trace.
- [ ] Restrict artifact access and set a short retention period before sharing a run.

## Related lessons

- [Files, APIs and Automation](https://coders-hub.com/courses/python-mastery/files-apis-automation-scripts)
- [Testing and Shipping](https://coders-hub.com/courses/python-mastery/packaging-testing-shipping-production)

---

Built with ❤️ by [Coders Hub](https://coders-hub.com/) · [☕ Buy me a coffee](https://buymeacoffee.com/coders_hub)
