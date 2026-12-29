"""Pixel comparisons at equal viewport size, always within one browser."""

from io import BytesIO

from PIL import Image, ImageChops, ImageOps


def pixel_diff(before: bytes, after: bytes, threshold: int = 15):
    if not 0 <= threshold <= 255:
        raise ValueError("Channel threshold must be between 0 and 255")
    with Image.open(BytesIO(before)) as first, Image.open(BytesIO(after)) as second:
        a, b = first.convert("RGB"), second.convert("RGB")
    if a.size != b.size:
        raise ValueError("The viewport and device scale must match")
    r, g, blue = ImageChops.difference(a, b).split()
    delta = ImageChops.lighter(ImageChops.lighter(r, g), blue)
    mask = delta.point(lambda v: 255 if v > threshold else 0)
    changed = mask.histogram()[-1]
    w, h = a.size
    faded = ImageOps.colorize(b.convert("L"), "#8590a8", "#f4f6ff")
    faded.paste("#e02762", (0, 0, w, h), mask)
    out = BytesIO()
    faded.save(out, format="PNG", optimize=True)
    return {
        "changed": changed,
        "pixels": w * h,
        "bbox": mask.getbbox(),
        "threshold": threshold,
    }, out.getvalue()
