#!/usr/bin/env python3
"""Generate docs/p/<id>.html pattern pages from docs/data.js + tools/pages.json."""
import json, html, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
data = json.loads(subprocess.run(["node", "-e", "global.window={};eval(require('fs').readFileSync(process.argv[1],'utf8'));console.log(JSON.stringify(window.PATTERNS))", str(DOCS / "data.js")], capture_output=True, text=True, check=True).stdout)
pages = json.loads((ROOT / "tools" / "pages.json").read_text())
e = html.escape
(DOCS / "p").mkdir(exist_ok=True)
def yd(n): return f"{n:,} yd / {round(n*0.9144):,} m"
for p in data:
    pg = pages[p["id"]]
    yarns = ""
    for o in p["options"]:
        if o["label"]: yarns += f'<div class="o">{e(o["label"])}</div>'
        for y in o["yarns"]:
            rng = yd(y["min"]) if y["min"] == y["max"] else f'{y["min"]:,}–{y["max"]:,} yd ({round(y["min"]*.9144):,}–{round(y["max"]*.9144):,} m)'
            yarns += f'<div class="y"><b>{e(y["role"])}</b> · {e(y["weight"])} · {rng}<small>{e(y["desc"])}</small></div>'
    facts = "".join(f"<dt>{k}</dt><dd>{e(v)}</dd>" for k, v in [("Sizes", p["sizes"]), ("Gauge", p["gauge"]), ("Needles", p["needles"]), ("Built", p["construction"])])
    toc = "".join(f'<a href="#pg{i}">{i}</a>' for i in range(1, pg["pages"] + 1))
    sheets = ""
    for i in range(1, pg["pages"] + 1):
        t = pg["text"][i - 1]
        det = f'<details><summary>Text of this page</summary><pre>{e(t)}</pre></details>' if t else ""
        sheets += f'<figure class="sheet" id="pg{i}"><img src="../patterns/{p["id"]}/page-{i:02d}.jpg" alt="{e(p["name"])}, page {i}" loading="lazy">{det}<figcaption><span>Page {i} of {pg["pages"]}</span><a href="#top">Back to top ↑</a></figcaption></figure>'
    kind = e(p["type"]) + (" · " + e(p["level"]) if p.get("level") else "")
    out = f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p["name"])} · The Pattern Drawer</title>
<meta name="description" content="{e(p["summary"])}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Fraunces:ital,opsz,wght,SOFT,WONK@0,9..144,400..700,0..100,0..1;1,9..144,400..600,0..100,0..1&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../style.css"></head>
<body><div class="wrap" id="top">
<a class="back" href="../">← All patterns</a>
<div class="hd">
 <div class="photo"><img src="../patterns/{p["id"]}/hero.jpg" alt="{e(p["name"])}"></div>
 <div>
  <div class="kind">{kind}</div>
  <h1>{e(p["name"])}</h1>
  <div class="by">by {e(p["designer"])}</div>
  <p class="sum">{e(p["summary"])}</p>
  <dl class="facts">{facts}</dl>
  <div class="yarnbox"><h2>Yarn you'll need</h2><div class="hint">Smallest to largest size</div>{yarns}</div>
 </div>
</div>
<section class="pat"><h2>The pattern</h2><p>Original pages, in full. Open “Text of this page” under any page to select or copy the words.</p>
<nav class="toc" aria-label="Pages">{toc}</nav>{sheets}</section>
<footer>Pattern © {e(p["designer"])}. Kept here as a personal copy.</footer>
</div></body></html>'''
    (DOCS / "p" / f'{p["id"]}.html').write_text(out)
print(len(data), "pages written")
