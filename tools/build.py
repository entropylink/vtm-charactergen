#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
build.py — assemble the self-contained single-file app into dist/index.html.

Inlines: app CSS, pdf-lib + JSZip (vendored), the verified field map, the blank
template PDF (base64), the sample input, and the app JS. The result has no
runtime dependency except Google Fonts (which degrades to a system serif
offline), so it works from a double-click, a static host, or an email.

Usage:
    python tools/build.py
"""
import base64
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(rel, mode="r"):
    with open(os.path.join(ROOT, rel), mode, **({"encoding": "utf-8"} if "b" not in mode else {})) as f:
        return f.read()


def main():
    html = read("src/index.html")

    # MrGone's editable sheet is fan work we don't redistribute. If a local
    # copy exists it gets embedded (personal builds); the public build ships
    # without it and the app asks the user to load their own copy.
    tpl_path = os.path.join(ROOT, "VampireRev1-Page_BlankSkills_Editable.pdf")
    template_b64 = ""
    if os.path.exists(tpl_path):
        template_b64 = base64.b64encode(read("VampireRev1-Page_BlankSkills_Editable.pdf", "rb")).decode("ascii")

    dp_logo_b64 = base64.b64encode(read("vendor/darkpack_logo_240.png", "rb")).decode("ascii")
    field_map = read("src/field-map.json").strip()  # valid JS object literal
    sample = json.dumps(read("VTM Random Toons Assamite.txt"))  # JS string literal

    replacements = {
        "/*__STYLES__*/": read("src/app.css"),
        "/*__PDFLIB__*/": read("vendor/pdf-lib.min.js"),
        "/*__JSZIP__*/": read("vendor/jszip.min.js"),
        "/*__FIELDMAP__*/": field_map,
        "/*__TEMPLATE__*/": template_b64,
        "/*__DPLOGO__*/": dp_logo_b64,
        "/*__SAMPLE__*/": sample,
        "/*__PARSER__*/": read("src/parser.js"),
        "/*__NAMES__*/": read("src/names.js"),
        "/*__GENERATOR__*/": read("src/generator.js"),
        "/*__FILL__*/": read("src/fill.js"),
        "/*__APPUI__*/": read("src/app.ui.js"),
        "/*__ATMOS__*/": read("src/atmosphere.js"),
    }

    for token, value in replacements.items():
        if token not in html:
            raise SystemExit("Placeholder missing in index.html: " + token)
        html = html.replace(token, value)

    # One self-contained, double-clickable app at the repo root (Windows opens
    # .html in the browser).
    out = os.path.join(ROOT, "VtM Toon Studio.html")
    with open(out, "w", encoding="utf-8") as f:
        f.write(html)

    size_mb = os.path.getsize(out) / (1024 * 1024)
    print("Wrote 'VtM Toon Studio.html'  ({:.2f} MB)".format(size_mb))
    print("  -> Double-click it to open the app in your browser.")
    if template_b64:
        print("  template embedded : {:.0f} KB (base64) — PERSONAL BUILD, do not publish".format(len(template_b64) / 1024))
    else:
        print("  template embedded : none (public build — user loads their own sheet)")


if __name__ == "__main__":
    main()
