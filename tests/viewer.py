"""Exercise recorded results, downloads and the live iframe on three engines."""

import json
import sys
from pathlib import Path
from tempfile import TemporaryDirectory
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
url = sys.argv[1] if len(sys.argv) > 1 else (root / "index.html").as_uri()
with sync_playwright() as pw, TemporaryDirectory() as tmp:
    for name in ("chromium", "firefox", "webkit"):
        browser = getattr(pw, name).launch()
        page = browser.new_page(viewport={"width": 1280, "height": 800})
        page.set_default_timeout(30000 if url.startswith("https://") else 10500)
        errors = []
        page.on("pageerror", lambda exc: errors.append(str(exc)))
        page.goto(url, timeout=35000)
        assert page.locator(".run").count() == 9
        assert page.inner_text("#score") == "6 / 9 pass"
        assert "56.94" in page.inner_text("#finding")
        for i in range(9):
            page.click(f'[data-n="{i}"]')
            page.wait_for_function(
                "[...document.querySelectorAll('figure img')].every(x=>x.complete&&x.naturalWidth>0)"
            )
            assert page.locator(".annotation.bad").count() == int(i % 3 == 0)
        page.click('[data-n="0"]')
        page.click("#wipe")
        page.locator("#slide").press("ArrowLeft")
        assert page.input_value("#slide") == "69"
        page.click("#diff")
        assert "1,340" in page.inner_text("#stage")
        page.click("#inspect")
        assert "20.94" in page.inner_text("#modalBody")
        page.click("#close")
        page.click("#fixed")
        assert page.inner_text("#score") == "9 / 9 pass"
        page.click("#export")
        with page.expect_download() as action:
            page.click('a[download][href$="json"]')
        path = Path(tmp) / "data.json"
        action.value.save_as(path)
        assert len(json.loads(path.read_bytes())["cases"]) == 9
        page.click("#close")
        page.click("#regression")
        page.click("#test")

        def match(needle):
            page.wait_for_function(
                "s=>document.getElementById('liveResult').innerText.includes(s)",
                arg=needle,
            )

        match("clipped")
        page.eval_on_selector(
            "#width", """el=>{el.value=450;el.dispatchEvent(new Event('input'))}"""
        )
        match("450 px")
        match("visible")
        page.eval_on_selector(
            "#width", """el=>{el.value=375;el.dispatchEvent(new Event('input'))}"""
        )
        match("clipped")
        page.click("#fixed")
        match("visible")
        page.click("#again")
        match("visible")
        page.click("#lang")
        match("完整")
        page.click("#compare")
        page.click("#pair")
        for width in [320, 360, 390, 620, 820, 920, 1024, 1440]:
            page.set_viewport_size({"width": width, "height": 820})
            page.wait_for_timeout(60)
            assert page.evaluate("document.documentElement.scrollWidth<=innerWidth"), (
                name,
                width,
            )
        assert not errors, errors
        print(
            name,
            "replay, controls, live regression and responsive layout passed",
            flush=True,
        )
        browser.close()
