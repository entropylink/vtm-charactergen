# VtM Toon Studio

Roll random **Vampire: The Masquerade** characters and get real, filled
character sheets — all in one browser page. Generate a whole coterie in a click,
or paste output from the old text generator. Characters render as rich cards in
the app; to also export filled PDF sheets, load your own copy of MrGone's
classic fan-made editable sheet (free from
[MrGone's Character Sheets](http://www.mrgone.rocksolidshells.com/) — the sheet
is his work and is **not** bundled with this tool).

- **No install.** One self-contained HTML file — double-click it, host it, or email it.
- **Works anywhere.** Desktop or phone; works offline once loaded.
- **Private.** 100% client-side. Nothing is uploaded — your data never leaves your device.
- **Two ways in:** *Generate* random characters, or *Paste* generator `.txt`.
- **Real sheets, fully filled.** Load MrGone's editable V20/Revised sheet
  ("Vampire Revised 1-Page, Blank Skills, Editable" — *Use my own sheet*) and
  every character fills it: identity, attributes, abilities (+specialties),
  disciplines, backgrounds, merits & flaws, virtues, Willpower, Humanity,
  **clan weakness**, and **blood pool / points-per-turn by generation**.
  Without a sheet loaded, the cards, editor, seeds, and JSON export all still
  work — only PDF export waits for a sheet.
- **Coterie tools.** Reproducible **seeds**, per-card **Reroll / Lock / Edit**,
  and your locked characters + settings **persist across sessions**.
- **Download your way.** Editable or flattened (print-ready) PDF, per character,
  as a **.zip**, or as **one combined PDF**.
- **Gothic atmosphere.** A fully self-contained animated background — blood-glow
  lighting, a rotating occult seal, drifting embers, damask and grain — that
  respects `prefers-reduced-motion`.

> This merges two former projects — the Python **character generator** and the
> PDF **sheet filler** — into a single web app. The originals are archived in
> [`legacy/`](legacy/). See [`plan.md`](plan.md) for the merge write-up.

---

## Use it

**Double-click [`VtM Toon Studio.html`](VtM%20Toon%20Studio.html)** in the project
folder. It opens in your default browser — no install, no server.

> Don't double-click the `.py` files — those are code and open in an editor. The
> app is the `.html` file.

Then either:

- **Generate:** pick a Clan (or *Random*), a Generation (or *Random*), how many,
  and press **Generate**.
- **Paste text:** switch to *Paste text*, paste your generator `.txt` (or **Load
  sample**), and press **Fill sheets**.

To export PDFs: download MrGone's "Vampire Revised 1-Page (Blank Skills,
Editable)" from his site, load it with **Use my own sheet**, pick a format
(*Editable* / *Flattened*), then **Download** each character or **Download all
(.zip)**. Toggle **EN/ES** any time.

---

## What it generates

V20 creation rules (evolved from the original Python generator):

- **Identity:** random name (by gender), concept, nature, demeanor.
- **Clan / Bloodline:** all **13 clans** and **18 V20 bloodlines** (Baali,
  Daughters of Cacophony, Gargoyles, Harbingers of Skulls, Kiasyd, Nagaraja,
  Salubri, Samedi, True Brujah, Blood Brothers, Ahrimanes, Cappadocians,
  Lhiannan, the City/Country Gangrel, Caitiff, Panders, …) — pick one or use
  *Random clan / Random bloodline / Random any*. Each sets the correct sect and
  three clan disciplines (Caitiff/Panders roll three at random), and Malkavians
  get a random derangement.
- **Attributes:** priorities 7/5/3 (cap 5). **Abilities:** V20 lists (10/10/10),
  priorities 13/9/5 (creation cap 4); ratings of 4+ get a **specialty** on the
  write-in line. **Virtues:** 7 points (cap 5). **Disciplines:** 9 points over
  the clan's three (creation cap 4).
- **Backgrounds:** 5 dots across 2–3 rolled backgrounds. **Merits & Flaws:**
  rolled from curated V20 tables with point costs on the sheet.
- **15 freebie points** (+flaw points, −merit costs) spent at V20 costs
  (attribute 5, ability 2, discipline 7, background 1, Willpower 1, Humanity 2) —
  the budget is exactly accounted and unit-tested.
- **Derived:** Willpower (= Courage) and Humanity (= Conscience + Self-Control),
  then freebies may raise them; blood pool and points-per-turn come from
  Generation.

Info with no field on the sheet (Sect, Gender, Derangement) is shown on the
on-screen card so it isn't lost.

---

## How it works

Everything runs client-side. The mapping onto the sheet's 588 form fields is
**verified from the template's actual widget geometry** (the sheet uses 8 dots
per trait and blank write-in ability lines) — see
[`docs/field-map-notes.md`](docs/field-map-notes.md).

- **[pdf-lib](https://pdf-lib.js.org/)** fills / flattens the AcroForm PDF.
- **[JSZip](https://stuk.github.io/jszip/)** bundles "Download all".

Performance: loading with the fastest parser and baking appearances only on the
fields we fill keeps each sheet at ~0.3s even on low-powered devices.

---

## Project layout

```
src/
  generator.js    roll random characters (JS port of the Python generator)
  parser.js       parse pasted generator .txt
  fill.js         pdf-lib fill / flatten engine
  field-map.json  verified field/dot map (generated; do not hand-edit)
  app.css         Entropy house-style UI
  app.ui.js       UI wiring (generate + paste → cards → download)
  index.html      app shell with build placeholders
tools/
  extract_field_map.py  PyMuPDF: derive + verify field-map.json from the template
  build.py              inline everything into the single-file app
  test_generator.cjs    headless tests for the generator (rules + fill)
  test_fill.cjs         headless test of parse + fill
vendor/           pdf-lib + JSZip (inlined at build time)
legacy/           the original Python generator + filler (reference only)
docs/             field-map notes

VtM Toon Studio.html   the built, self-contained app  ← double-click this
```

---

## Build from source

```bash
# (only if the template changes) regenerate + verify the field map
pip install pymupdf
python tools/extract_field_map.py \
    --pdf "VampireRev1-Page_BlankSkills_Editable.pdf" --out src/field-map.json

# assemble the single-file app  ->  "VtM Toon Studio.html"
npm run build        # (= python tools/build.py)

# headless checks (Node) — also run by CI on every push
npm run check        # syntax-check all modules
npm test             # generator rules/budget/seed tests + fill round-trip
```

To preview locally: `python -m http.server` in the repo root, then open
`http://localhost:8000/VtM%20Toon%20Studio.html`.

---

## Known limitations

- **Flattened** output (and the combined PDF, which flattens each page) is
  heavier than editable; fast on desktop, a few seconds on older phones.
- Ships with the embedded Revised **BlankSkills** sheet. Uploading an arbitrary
  template is a possible future step.
- Health boxes are left empty (they track damage in play, not creation).
- Appearance-0 lineages (Nosferatu, Samedi, …) keep Appearance ≥1 on the dots;
  the printed clan weakness documents the true rating.

---

## License / attribution

Code: [MIT](LICENSE). Full attribution in [NOTICE](NOTICE).

The bundled sheet template is the classic fan-made editable sheet by **MrGone**
(MrGone's Character Sheets) — credit to him for it.

> Portions of the materials are the copyrights and trademarks of Paradox
> Interactive AB, and are used with permission. All rights reserved. For more
> information please visit [worldofdarkness.com](https://www.worldofdarkness.com).

This is an **unofficial, fan-made** tool released under the **[Dark Pack](https://www.worldofdarkness.com/dark-pack)**
(Paradox's community content policy for World of Darkness). It is **not** official
World of Darkness material and is not published or endorsed by Paradox
Interactive. It is **free and may not be sold**. The MIT license covers the code
only — not the *Vampire: The Masquerade* names/terms/material or the bundled
character sheet, which remain © White Wolf / Paradox Interactive.

The Dark Pack logo in the footer is a **fan recreation**; if you redistribute,
swap in Paradox's official logo asset (one clearly-marked spot in
`src/index.html`).
