"""Live access regression check; obtain a preview session before running."""
import asyncio
from playwright.async_api import async_playwright, expect
from lovable_playwright_defaults import signed_in_context


async def main():
    async with async_playwright() as playwright:
        browser = await playwright.chromium.launch(headless=True)
        context = await signed_in_context(browser, viewport={"width": 1280, "height": 1800})
        page = await context.new_page()
        challenge_request = asyncio.get_running_loop().create_future()

        def capture(request):
            if "/rest/v1/challenges?" in request.url and not challenge_request.done():
                challenge_request.set_result(request)

        page.on("request", capture)
        try:
            await page.goto("http://localhost:8080/leaderboard", wait_until="domcontentloaded")
            await expect(page.get_by_role("switch", name="Friends board", exact=True)).to_be_visible()
            await expect(page.get_by_text("Bottle Flip", exact=True)).to_be_visible()
            request = await challenge_request
            headers = await request.all_headers()
            endpoint = request.url.split("?")[0] + "?select=id&limit=1"
            member = await context.request.get(endpoint, headers={
                "apikey": headers["apikey"], "authorization": headers["authorization"]
            })
            assert member.status == 200, "Signed-in challenge read failed"
            assert len(await member.json()) == 1, "Signed-in user cannot read challenges"
            print("PASS: signed-in user reads challenges and sees the Bottle Flip board")

            anonymous = await browser.new_context()
            response = await anonymous.request.get(endpoint, headers={"apikey": headers["apikey"]})
            assert response.status in (200, 401, 403), "Unexpected anonymous response"
            if response.status == 200:
                assert await response.json() == [], "Anonymous caller can read challenges"
            print("PASS: signed-out caller receives no challenge records")
            await anonymous.close()
        except Exception:
            print(await page.locator("body").aria_snapshot())
            raise
        finally:
            await browser.close()


if __name__ == "__main__":
    asyncio.run(main())