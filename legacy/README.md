# legacy/

Original Python code, kept for reference only. **Everything here has been ported
into the browser app** (`VtM Toon Studio.html` at the repo root) — you don't need
to run any of it. Just double-click the app.

## `fill_vtm_sheets.py`
The original command-line PDF filler (Python + pdfrw). Superseded by `src/fill.js`.
Known bugs since fixed: multi-word text rendered blank, the dot-fill map was wrong
(assumed 5 dots/trait; the sheet has 8), and Disciplines/Virtues/Willpower/Humanity
were never filled.

## `VTM Toon Generator/`
The original random character generator (Python, interactive CLI, one character
per run, appended to a `.txt`). Its logic — attribute/ability/virtue/discipline
point pools, clan tables, name/nature/concept lists — is ported faithfully to
`src/generator.js`, which now runs in the browser. Compiled `.pyc` files and the
generated `VTM Random Toons *.txt` outputs were removed (regenerable / not source).

See `plan.md` for the full merge write-up and `docs/field-map-notes.md` for the
verified sheet field map.
