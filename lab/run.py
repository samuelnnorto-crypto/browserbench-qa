"""Build a portable, measured comparison of three versions of a local static page."""

import argparse
import base64
import json
import re
from contextlib import contextmanager
from functools import partial
from html import escape
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright
from compare import pixel_diff

ROOT = Path(__file__).resolve().parents[1]
AUDIT = (
    (ROOT / "lab" / "audit.js").read_text(encoding="utf-8").strip().removesuffix(";")
)
BUILDS = ("baseline", "regression", "fixed")
SIZES = [(375, 555), (820, 550), (1280, 575)]


class Static(SimpleHTTPRequestHandler):
    def log_message(self, fmt, *args):
        pass

    def send_head(self):
        root = Path(self.directory).resolve()
        requested = Path(self.translate_path(self.path)).resolve()
        if not requested.is_relative_to(root) or not requested.is_file():
            self.send_error(404)
            return None
        return super().send_head()


@contextmanager
def serve(folder):
    with ThreadingHTTPServer(
        ("127.0.0.1", 0), partial(Static, directory=str(folder))
    ) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}"
        finally:
            server.shutdown()
            thread.join()


def capture(browser, url, size, folder, prefix):
    """Isolated context, no external services or prior cookies."""
    page = browser.new_page(
        viewport=dict(zip(("width", "height"), size)),
        device_scale_factor=1,
        locale="en-GB",
        timezone_id="UTC",
        reduced_motion="reduce",
        color_scheme="light",
        service_workers="block",
    )
    origin = urlsplit(url).netloc
    page.route(
        "**/*",
        lambda route: (
            route.continue_()
            if urlsplit(route.request.url).netloc == origin
            and route.request.url.startswith("http://")
            else route.abort()
        ),
    )
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on(
        "response",
        lambda resp: (
            errors.append(f"{resp.status} {resp.url}") if resp.status >= 400 else None
        ),
    )
    page.on(
        "requestfailed", lambda req: errors.append(f"Missing local resource {req.url}")
    )
    try:
        page.goto(url, wait_until="load", timeout=15000)
        page.evaluate("""async () => {
          await document.fonts.ready;
          await Promise.all([...document.images].map(i=>i.decode()));
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        }""")
        audit = page.evaluate("() => (" + AUDIT + ")(document)")
        if not audit["checked"]:
            raise ValueError("Mark visible targets with data-bench before running")
        png = page.screenshot(animations="disabled", caret="hide", scale="css")
        if errors:
            raise ValueError("Fixture failed to load: " + ", ".join(errors[:3]))
        path = folder / (prefix + ".png")
        path.write_bytes(png)
        audit["file"] = path.name
        return audit, png
    finally:
        page.close()


def run(
    root,
    page_path,
    folder,
    sizes=SIZES,
    threshold=15,
    engines=("chromium", "firefox", "webkit"),
):
    root = Path(root).resolve()
    page = (root / page_path).resolve()
    if (
        not page.is_relative_to(root)
        or not page.is_file()
        or not re.fullmatch(r"[\w./-]+\.html", page_path)
    ):
        raise ValueError(
            "Provide a relative path to an HTML file inside the local site root"
        )
    folder = Path(folder).resolve()
    folder.mkdir(parents=True, exist_ok=True)
    cases = []
    with serve(root) as origin, sync_playwright() as pw:
        for engine in engines:
            browser = getattr(pw, engine).launch()
            try:
                for size in sizes:
                    prefix = f"{engine}-{size[0]}x{size[1]}"
                    row = {
                        "engine": engine,
                        "version": browser.version,
                        "width": size[0],
                        "height": size[1],
                        "builds": {},
                    }
                    for build in BUILDS:
                        result, png = capture(
                            browser,
                            f"{origin}/{page_path}?build={build}",
                            size,
                            folder,
                            prefix + "-" + build,
                        )
                        if build == "baseline":
                            baseline = png
                        else:
                            stats, diff = pixel_diff(baseline, png, threshold)
                            stats["file"] = prefix + "-" + build + "-diff.png"
                            (folder / stats["file"]).write_bytes(diff)
                            result["diff"] = stats
                        row["builds"][build] = result
                    cases.append(row)
                    print(
                        prefix,
                        [
                            (
                                name,
                                len(item["findings"]),
                                item.get("diff", {}).get("changed", 0),
                            )
                            for name, item in row["builds"].items()
                        ],
                        flush=True,
                    )
            finally:
                browser.close()
    report = {"schema": 1, "fixture": page_path, "pixelRatio": 1, "cases": cases}
    js = json.dumps(report, ensure_ascii=True, indent=2)
    (folder / "results.json").write_text(js + "\n", encoding="utf-8", newline="\n")
    (folder / "results.js").write_text(
        "window.BenchData = " + js + ";\n", encoding="utf-8", newline="\n"
    )
    (folder / "report.html").write_text(
        portable(report, folder), encoding="utf-8", newline="\n"
    )
    return report


def portable(report, folder):
    """Standalone HTML for review or printing. Never needs a web server."""
    parts = [
        """<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BrowserBench | Evidence report</title>
<style>body{font:16px/1.5 system-ui;margin:4% auto;width:92%;max-width:1180px;color:#21263b}h1,h2,p{margin:.6em 0}
section{break-before:page;border-top:2px solid #4c4ce0;padding-top:15px;margin-top:30px}
div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(170px,100%),1fr));gap:12px}figure{margin:0}
img{width:100%;height:auto;max-height:46vh;object-fit:contain;object-position:left top}figcaption{font-weight:650;margin:.4em 0}
li{margin:.6em 0}small{font-size:.8em}table{width:100%;text-align:left;border-collapse:collapse}td,th{padding:6px;border-bottom:1px solid #ddd} @media print{body{font-size:11pt}div{grid-template-columns:repeat(4,1fr)}}
</style><body><h1>BrowserBench</h1>"""
    ]
    parts.append(
        f"<p>Local fixture <b>{escape(report['fixture'])}</b>. Each comparison uses the same browser and viewport. "
        "Numbers in the results table count geometry warnings. Pink marks pixels changed beyond the RGB threshold.</p>"
    )
    parts.append(
        "<table><thead><tr><th>Engine</th><th>CSS pixels</th><th>Base</th><th>Before fix</th><th>After fix</th></tr></thead><tbody>"
    )
    for c in report["cases"]:
        parts.append(
            f"<tr><td>{c['engine']}</td><td>{c['width']} × {c['height']}</td>"
            + "".join(f"<td>{len(b['findings'])}</td>" for b in c["builds"].values())
            + "</tr>"
        )
    parts.append("</tbody></table>")
    for c in report["cases"]:
        b = c["builds"]
        parts.append(
            f"<section><h2>{c['engine']} {escape(c['version'])} / {c['width']} × {c['height']}</h2><div>"
        )
        for name, entry in [
            ("Baseline", b["baseline"]),
            ("Regression", b["regression"]),
            ("Difference", b["regression"]["diff"]),
            ("Fixed", b["fixed"]),
        ]:
            image = base64.b64encode((folder / entry["file"]).read_bytes()).decode()
            parts.append(
                f'<figure><figcaption>{name}</figcaption><img alt="{name}" src="data:image/png;base64,{image}"></figure>'
            )
        parts.append("</div><ul>")
        for name, entry in b.items():
            issues = "".join(
                f"<br>{escape(f['label'])} / {f['type']} / {f['px']} CSS px"
                for f in entry["findings"]
            )
            diff = entry.get("diff")
            pixels = (
                f" · {diff['changed']:,} changed pixels (channel delta &gt; {diff['threshold']})"
                if diff
                else ""
            )
            parts.append(
                f"<li><b>{name}</b> · {entry['checked']} targets · {len(entry['findings'])} findings{pixels}{issues}</li>"
            )
        parts.append("</ul></section>")
    return "".join(parts) + "</body></html>"


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--root", type=Path, default=ROOT, help="Trusted local static site folder"
    )
    parser.add_argument(
        "--page", default="demo/index.html", help="HTML path relative to --root"
    )
    parser.add_argument("--out", type=Path, default=ROOT / "report")
    parser.add_argument(
        "--threshold", type=int, default=15, choices=range(256), metavar="0-255"
    )
    parser.add_argument(
        "--check",
        action="store_true",
        help="Fail on baseline warnings, remaining issues or changed pixels in the fixed build",
    )
    args = parser.parse_args()
    results = run(args.root, args.page, args.out, threshold=args.threshold)
    if args.check and any(
        c["builds"]["baseline"]["findings"]
        or c["builds"]["fixed"]["findings"]
        or c["builds"]["fixed"]["diff"]["changed"]
        for c in results["cases"]
    ):
        raise SystemExit("The fixed candidate did not match a clean baseline")
