import io
import json
import sys
import unittest
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root / "lab"))
from compare import pixel_diff


def tile(color, size=(1, 1)):
    buf = io.BytesIO()
    Image.new("RGB", size, color).save(buf, format="PNG")
    return buf.getvalue()


class VisualChecks(unittest.TestCase):
    def test_strict_threshold(self):
        before = tile((0, 0, 0))
        self.assertEqual(pixel_diff(before, tile((0, 15, 0)))[0]["changed"], 0)
        self.assertEqual(pixel_diff(before, tile((16, 20, 99)))[0]["changed"], 1)

    def test_dimension_guard(self):
        with self.assertRaises(ValueError):
            pixel_diff(tile("red"), tile("red", (1, 2)))

    def test_reference_report(self):
        folder = root / "report"
        data = json.loads((folder / "results.json").read_text())
        expected = {
            (b, w) for b in ["chromium", "firefox", "webkit"] for w in [375, 820, 1280]
        }
        self.assertEqual(len(data["cases"]), 9)
        self.assertEqual({(c["engine"], c["width"]) for c in data["cases"]}, expected)
        for c in data["cases"]:
            records = c["builds"]
            base = records["baseline"]
            broken = records["regression"]
            fixed = records["fixed"]
            small = c["width"] == 375
            self.assertEqual(base["findings"], [])
            self.assertEqual(fixed["findings"], [])
            self.assertEqual(
                {s["type"] for s in broken["findings"]},
                {"viewport", "clipped"} if small else set(),
            )
            if small:
                self.assertTrue(
                    all(f["label"] == "Total price" for f in broken["findings"])
                )
                clip = next(f for f in broken["findings"] if f["type"] == "clipped")
                self.assertTrue(45 < clip["px"] < 70)
            for b in [broken, fixed]:
                measured, heatmap = pixel_diff(
                    (folder / base["file"]).read_bytes(),
                    (folder / b["file"]).read_bytes(),
                )
                stats = b["diff"]
                self.assertEqual(measured["changed"], stats["changed"])
                self.assertEqual(measured["pixels"], c["width"] * c["height"])
                self.assertEqual(bool(stats["changed"]), b is broken and small)
                self.assertEqual(
                    Image.open(io.BytesIO(heatmap)).tobytes(),
                    Image.open(folder / stats["file"]).tobytes(),
                )
        self.assertEqual(
            (folder / "report.html")
            .read_text(encoding="utf-8")
            .count("data:image/png;base64,"),
            36,
        )


if __name__ == "__main__":
    unittest.main()
