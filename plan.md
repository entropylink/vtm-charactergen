# plan.md — Merge the generator + the sheet filler into one webapp

**Goal (2026-07-09):** merge the two projects — the **VtM random character
generator** (Python, in `VTM Toon Generator/`) and the **PDF sheet filler**
(browser app) — into **one self-contained, standalone web app** that generates
characters *and* fills official sheets, entirely in the browser. Use it
anywhere: double-click one HTML file, no install, no server, nothing uploaded.

> **v2.0 (2026-07-10):** the post-merge audit was implemented on top of this
> plan. Sheet completeness: clan weakness, Path (Humanity), blood pool +
> points-per-turn by generation, temp Willpower boxes, backgrounds (5 dots),
> merits & flaws with costs, ability specialties at 4+. Generator: V20 ability
> lists (10/10/10), virtues cap 5, 15 freebie points with an exact budget
> ledger (unit-tested over 2000 rolls), seeded RNG. UX: per-card
> Reroll / Lock / Edit, reproducible seed input, localStorage persistence
> (versioned key), combined single-PDF download. Repo: MIT LICENSE (code only),
> package.json scripts, GitHub Actions CI, favicon/meta; resizing no longer
> drains the blood pool. Remaining ideas: arbitrary template upload + in-app
> field-map editor; full stat editor; hosting (needs a public-visibility
> decision).

---

## 1. Where we are

- **Filler (done):** a single-file browser app builds to `VtM Sheet Filler.html`.
  It parses generator `.txt`, fills the real editable V20 sheet with pdf-lib
  (verified field map), and downloads editable/flattened PDFs. Modules:
  `src/parser.js`, `src/fill.js`, `src/field-map.json`, `src/app.ui.js`,
  `src/app.css`, `src/index.html`; built by `tools/build.py`.
- **Generator (to merge):** Python CLI that rolls a random character and writes
  the `.txt` the filler consumes. Multiple scripts (per-clan, v1–v3, GUI), plus
  data lists. Interactive (`input()`), one character per run, appends to a file.

The two are two halves of one workflow. Today the human runs the Python, copies
the `.txt`, and pastes it into the app. **After the merge that all happens in the
app.**

---

## 2. Target: one app, two input modes

```
VtM Toon Studio.html  (one self-contained file)
 ├── Mode A — Generate (NEW)
 │     pick Clan (or Random) · Generation (or Random) · how many → Generate
 │     → rolls N characters in-browser (JS port of the Python generator)
 │
 └── Mode B — Paste (existing)
       paste generator .txt → parse
 ↓ (both produce the same character objects)
 Fill engine (pdf-lib) → character cards → Download (editable / flattened) · Zip all · EN/ES
```

Generated characters flow **straight into the fill engine** as structured
objects — no `.txt` round-trip. A "copy as .txt" export is kept for
compatibility with the old format.

---

## 3. Generator algorithm (faithful port spec)

Ported from `VTM_Functions.py` / `VTM_Toon_Generator_Assamite.py`. All ranges
inclusive; each distribution picks a random trait and increments it if below its
cap, until the point pool is spent (with an iteration guard).

- **Identity:** gender ∈ {Male, Female}; name = random first (by gender) + random
  last; concept, nature, demeanor each random from their lists (demeanor draws
  from the **natures** list, matching the original).
- **Attributes** (start 1 each): assign priorities **7 / 5 / 3** extra points to
  physical/social/mental at random; distribute within each category; **cap 5**.
- **Abilities** (start 0): priorities **13 / 9 / 5** to talents(9)/skills(10)/
  knowledges(10); **cap 4**.
- **Virtues** (Conscience/Self-Control/Courage, start 1): **7** points; **cap 4**.
- **Disciplines** (start 0): the clan's three disciplines; **9** points; **cap 4**.
- **Clan → sect / disciplines / derangement:**

  | Clan | Sect | Disciplines | Derangement |
  |------|------|-------------|-------------|
  | Assamite | Independent | Celerity, Obfuscate, Quietus | None |
  | Brujah | Camarilla | Celerity, Potence, Presence | None |
  | Followers of Set | Independent | Obfuscate, Presence, Serpentis | None |
  | Gangrel | Camarilla | Animalism, Fortitude, Protean | None |
  | Giovanni | Independent | Dominate, Necromancy, Potence | None |
  | Lasombra | Sabbat | Dominate, Obtenebration, Potence | None |
  | Malkavian | Camarilla | Auspex, Dementation, Obfuscate | **random** |
  | Nosferatu | Camarilla | Animalism, Obfuscate, Potence | None |
  | Ravnos | Independent | Animalism, Chimerstry, Fortitude | None |
  | Toreador | Camarilla | Auspex, Celerity, Presence | None |
  | Tremere | Camarilla | Auspex, Dominate, Thaumaturgy | None |
  | Tzimisce | Sabbat | Animalism, Auspex, Vicissitude | None |
  | Ventrue | Camarilla | Dominate, Fortitude, Presence | None |

- **Generation:** a chosen `8th`–`15th`, or random from that set.
- **Derived (added by the app, not the original generator):**
  Willpower = Courage; Humanity = Conscience + Self-Control.

The JS generator returns the **same object shape** `parser.js` produces, so
`fill.js` works unchanged.

---

## 4. Work plan

> **Status:** Phases A–D below were all completed — see the v2.0 note above.
> The unticked checkboxes are preserved as the original plan, for the record.

### Phase A — Port the generator to JS
- [ ] `src/generator.js`: data lists (names, concepts, natures, generations,
      derangements, clan table) + `generateCharacter(clanKey, genChoice)` and
      `generateMany(clanKey, genChoice, n)`, returning parser-shaped objects.
- [ ] `characterToText(char)` for optional `.txt` export in the legacy format.
- [ ] `tools/test_generator.cjs`: headless Node test — roll many, assert point
      totals/caps per rules, clan mappings, and that every object fills without
      warnings.

### Phase B — Merge into the UI
- [ ] Add a **Generate / Paste** mode switch to `index.html` + `app.css`.
- [ ] Generate controls: Clan select (13 + Random), Generation select
      (Random + 8th–15th), count, **Generate** button.
- [ ] `app.ui.js`: on generate → build chars → same fill/render path as paste.
- [ ] EN/ES strings for all new UI; show clan/derangement on the card.

### Phase C — Build + package
- [ ] `build.py`: inline `generator.js`; output the single standalone file
      (rename to `VtM Toon Studio.html`). Keep it fully offline/self-contained.
- [ ] Verify in-browser: Generate 7 (Random + specific clans) → fill → download
      → zip → EN/ES, no errors; render a generated sheet to confirm correctness.

### Phase D — Cleanup (remove what the merge obsoletes)
- [ ] Move the original Python generator to `legacy/VTM Toon Generator/` (source
      only) — its logic now lives in `generator.js`.
- [ ] Delete compiled/generated cruft: all `*.pyc`, `__pycache__/`, the
      generator's `VTM Random Toons *.txt` outputs, `output/`, and the stale
      sample `* - Assamite.pdf` files (all regenerable).
- [ ] Rename app + update README, `.gitignore`, and `.claude/launch.json`.

---

## 5. Decisions

1. **Faithful port, not a redesign.** Match the original's point pools and caps
   exactly (incl. abilities 13/9/5 and the cap-4 virtues), so characters roll
   the same as the Python. Balance tweaks are out of scope.
2. **One file, standalone.** Single root HTML, everything inlined (pdf-lib,
   JSZip, template, field map, generator). No runtime deps except Google Fonts
   (graceful offline fallback). Drop the separate `dist/` copy to keep it clean.
3. **Keep Paste mode.** Backward-compatible with existing `.txt` files.
4. **Preserve originals in `legacy/`.** Non-destructive: Python sources are moved,
   not deleted; only compiled/output junk is removed.
5. **Willpower/Humanity** stay derived (generator never produced them).

---

## 6. Cleanup manifest (what goes / stays)

| Item | Action |
|------|--------|
| `VTM Toon Generator/*.py` | → `legacy/VTM Toon Generator/` (reference) |
| `VTM Toon Generator/*.pyc`, `__pycache__/` | delete |
| `VTM Toon Generator/VTM Random Toons *.txt` | delete (regenerable) |
| root `* - Assamite.pdf` (7 samples), `output/` | delete (regenerable) |
| root `VTM Random Toons Assamite.txt` | keep (embedded sample for Paste mode) |
| `VampireRev1-...Editable.pdf` | keep (template, embedded at build) |
| `dist/` | remove (single root file is the deliverable) |
| `legacy/fill_vtm_sheets.py` | keep (already archived) |
