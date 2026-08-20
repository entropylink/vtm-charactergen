# Field-map notes (Phase 0 — verified)

Verified layout of `VampireRev1-Page_BlankSkills_Editable.pdf` (single page,
588 widgets). Produced by `tools/extract_field_map.py` → `src/field-map.json`,
and visually confirmed with a probe fill (distinct value per trait, rendered to
PNG). All coordinates are PDF points, origin top-left.

## Key findings that broke the original heuristic

- **8 dots per trait, not 5.** Every attribute/ability/discipline row has 8
  checkbox pips (`dotN`). The original `dot1–45`/`dot46–195` (5-per-trait)
  offsets were badly misaligned.
- **Blank ability lines.** This is the *BlankSkills* sheet — ability rows are
  empty write-in lines (`abilities1..30` are Text fields on those lines), not
  pre-labelled. So the app **writes the generator's ability names** onto the
  lines; positional filling is correct by construction (no V20-vs-Revised
  edition mismatch to resolve).
- **Identity dropdowns.** `Clan`, `nature`, `demeanor`, `gen` are ComboBoxes;
  `Name`, `concept` are Text. All accept arbitrary values.

## Verified map

| Section | Anchor fields | Dot ranges |
|---------|---------------|------------|
| Attributes (8 dots ea.) | `attrib1..9` | `dot1..dot72` |
| — order | Str,Dex,Sta \| Cha,Man,App \| Per,Int,Wit | col-major, 3×3 |
| Talents (10 lines) | `abilities1..10` | `dot73..dot152` |
| Skills (10 lines) | `abilities11..20` | `dot153..dot232` |
| Knowledges (10 lines) | `abilities21..30` | `dot233..dot312` |
| Disciplines (8 dots ea.) | `disciplines1..6` (ComboBox) | `dot313..dot360` |
| Backgrounds (unused) | `back1..6` | `dot361..dot408` |
| Virtues (5 dots ea.) | Conscience / Self-Control / Courage | `dot409..413 / 414..418 / 419..423` |
| Willpower (10) | — | `willdot1..10` |
| Humanity (10) | — | `hdot1..10` |

Generator → sheet: Talents list is 9 long (Revised), the column has 10 rows →
first 9 lines filled, row 10 left blank. Skills/Knowledges are 10 each.

## Derivations (generator gives virtues, not these totals)

- **Willpower** (permanent) = **Courage** rating.
- **Humanity** = **Conscience + Self-Control**.

## Reproduce

```bash
pip install pymupdf
python tools/extract_field_map.py \
    --pdf "VampireRev1-Page_BlankSkills_Editable.pdf" \
    --out src/field-map.json
```

The script fails (exit 1) if any dot row doesn't have its expected count, so the
map can't silently drift if the template is swapped.
