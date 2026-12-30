"""Exercise a local checkout with Chromium. No site, account or payment is used."""
import argparse
from pathlib import Path

ARTIFACTS = Path(__file__).resolve().parent / "artifacts"

CHECKOUT = """
<!doctype html><html lang="en"><title>Practice checkout</title>
<h1>Notebook shop</h1><p>One notebook · $8</p>
<main><button type="button">Place order</button></main>
<p role="status">Ready</p>
<script>
const button = document.querySelector("button")
button.onclick = () => {
  button.disabled = true
  setTimeout(() => {
    document.querySelector('[role="status"]').textContent = "Order confirmed"
  }, 250)
}
</script></html>
"""


def visit(page, scenario):
    html = CHECKOUT
    if scenario == "wrapped":
        html = html.replace("<main>", "<main><section>").replace("</main>", "</section></main>")
    if scenario == "broken":
        html = html.replace("Order confirmed", "Order pending")
    page.set_content(html)
    page.get_by_role("button", name="Place order", exact=True).click(timeout=3000)


def save_evidence(page, context, folder=ARTIFACTS):
    for name, capture in (("failure.png", page.screenshot), ("trace.zip", context.tracing.stop)):
        try:
            folder.mkdir(exist_ok=True)
            capture(path=folder / name)
            print("Saved", folder / name)
        except Exception as error:
            print("Could not save", name, type(error).__name__)


def run(scenario, channel=None):
    from playwright.sync_api import expect, sync_playwright
    with sync_playwright() as engine:
        browser = engine.chromium.launch(channel=channel)
        context = browser.new_context()
        page = context.new_page()
        context.tracing.start(screenshots=True, snapshots=True)
        try:
            visit(page, scenario)
            expect(page.get_by_role("status")).to_have_text("Order confirmed", timeout=3000)
        except Exception:
            save_evidence(page, context)
            raise
        else:
            context.tracing.stop()
            print("PASS: Order confirmed")
        finally:
            context.close()
            browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("scenario", choices=["normal", "wrapped", "broken"],
                        default="normal", nargs="?")
    parser.add_argument("--channel", choices=["chrome", "msedge"])
    args = parser.parse_args()
    run(args.scenario, args.channel)
