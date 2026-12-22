#!/usr/bin/env python3
"""Render pattern PDFs into docs/patterns/<id>/ (hero photo, page images, per-page text).
Usage: python3 -I tools/build_assets.py   (needs poppler-utils + Pillow)"""
import json, re, subprocess, sys, tempfile, pathlib
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
PDFS = ROOT / "yarn-patterns"
OUT = ROOT / "docs" / "patterns"

# id -> (pdf filename, hero spec). Hero: "img:<n>" = nth embedded image on page 1 (pdfimages order),
# or "crop:x0,y0,x1,y1" = fractional crop of rendered page 1.
HEROES = {
 "raglan-kids": ("2017-07-24_Raglan_Child.indd.pdf", "crop:0.1,0.18,0.9,0.52"),
 "cable-crush": ("CABLE CRUSH HOODIE.pdf", "img:1"),
 "champagne": ("Champagne_Cardigan_ENGLISH.pdf", "img:0"),
 "frankie": ("Frankie_Blouse_ENGLISH.pdf", "img:0"),
 "carla-scarf": ("GIFT-PATTERN.pdf", "img:0"),
 "ivy": ("Ivy_Blouse_ENGLISH.pdf", "img:0"),
 "last-minute-wristwarmers": ("LAST MINUTE Handstulpen[20969]_EN.pdf", "img:0"),
 "mara-vest": ("MARA_Vest_English.pdf", "img:0"),
 "monday": ("Monday_Sweater_ENGLISH.pdf", "img:0"),
 "muki-wfh": ("MukiCrafts_WFH.pdf", "img:0"),
 "oslo-hat": ("Oslo_Hue_3.0_ENGELSK.pdf", "img:0"),
 "cindy-top": ("Pattern_CindyTop.pdf", "img:1"),
 "jacques-top": ("Pattern_JacquesTop.pdf", "img:2"),
 "jean-sweater": ("Pattern_JeanSweater.pdf", "img:2"),
 "theo-sweater": ("Pattern_TheoSweater_inch.pdf", "img:0"),
 "top-gun-bomber": ("The Bumhugger Bolero.pdf", "img:1"),
}

def run(*a): subprocess.run(a, check=True, stdout=subprocess.DEVNULL)

def save_jpg(im, path, maxw, q=82):
    im = im.convert("RGB")
    if im.width > maxw: im = im.resize((maxw, round(im.height * maxw / im.width)), Image.LANCZOS)
    im.save(path, "JPEG", quality=q, optimize=True, progressive=True)

def main():
    manifest = {}
    for pid, (fn, hero) in HEROES.items():
        pdf = PDFS / fn
        d = OUT / pid; d.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory() as t:
            t = pathlib.Path(t)
            run("pdftoppm", "-jpeg", "-jpegopt", "quality=80", "-r", "110", str(pdf), str(t / "pg"))
            pages = sorted(t.glob("pg-*.jpg"), key=lambda p: int(p.stem.split("-")[1]))
            for i, p in enumerate(pages, 1):
                save_jpg(Image.open(p), d / f"page-{i:02d}.jpg", 1000, 78)
            kind, arg = hero.split(":")
            if kind == "img":
                run("pdfimages", "-png", "-f", "1", "-l", "1", str(pdf), str(t / "im"))
                ims = sorted(t.glob("im-*.png"))
                big = [p for p in ims if Image.open(p).width >= 300]
                src = Image.open(big[int(arg)])
            else:
                x0, y0, x1, y1 = map(float, arg.split(","))
                im = Image.open(pages[0]); w, h = im.size
                src = im.crop((int(x0*w), int(y0*h), int(x1*w), int(y1*h)))
            save_jpg(src, d / "hero.jpg", 900, 84)
            texts = []
            for i in range(1, len(pages) + 1):
                r = subprocess.run(["pdftotext", "-f", str(i), "-l", str(i), str(pdf), "-"], capture_output=True, text=True)
                txt = re.sub(r"\n{3,}", "\n\n", r.stdout.replace("\f", "")).strip()
                texts.append(txt)
        manifest[pid] = {"pages": len(pages), "text": texts}
        print(pid, len(pages), "pages")
    (ROOT / "tools" / "pages.json").write_text(json.dumps(manifest, ensure_ascii=False))

main()
