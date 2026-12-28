import asyncio
import os
from playwright.async_api import async_playwright, expect

async def monitor():
    async with async_playwright() as pw:
        browser = await pw.chromium.launch(channel=os.getenv("BROWSER_CHANNEL"))
        try:
            start = asyncio.get_running_loop().time()
            for i in range(3):
                await asyncio.sleep(max(0, start + 2*i - asyncio.get_running_loop().time()))
                context = await browser.new_context()
                await context.tracing.start(screenshots=True, snapshots=True)
                try:
                    page = await context.new_page()
                    await page.set_content("<h1>" + ("Pending" if i == 1 else "Ready") + "</h1>")
                    await expect(page.get_by_role("heading")).to_have_text("Ready", timeout=700)
                except AssertionError:
                    await context.tracing.stop(path=f"trace-{i}.zip")
                    print(i, "failed")
                else:
                    await context.tracing.stop()
                    print(i, "ready")
                finally:
                    await context.close()
        finally:
            await browser.close()

if __name__ == "__main__":
    asyncio.run(monitor())
