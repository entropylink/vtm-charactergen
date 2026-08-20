#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
fill_vtm_sheets.py

Parse a VTM characters .txt (your random generator output) and fill an editable
character sheet PDF for each character, saving as "<Name> - <Clan>.pdf".

Deps (install first):
    pip install pdfrw

Usage:
    python fill_vtm_sheets.py --txt "VTM Random Toons .txt" \
        --pdf "VampireRev1-Page_BlankSkills_Editable.pdf" \
        --out outdir

Extras:
    # To inspect field names in your PDF (so you can refine mapping below)
    python fill_vtm_sheets.py --pdf template.pdf --list-fields
"""
import re
import os
import argparse
from typing import List, Dict, Any
from pdfrw import PdfReader, PdfWriter, PageMerge, PdfDict, PdfName, PdfObject, IndirectPdfDict

# ------------- PDF FIELD MAPPING -------------
# Adjust these if your template uses slightly different field names
FIELD_MAP = {
    "name": "Name",
    "concept": "concept",
    "nature": "nature",
    "demeanor": "demeanor",
    "clan": "Clan",
    "generation": "gen",
    "sect": "Sect",             # if present (may not exist)
    "derangement": "Derangement"  # if present
}

# Attributes numeric summary fields on the template (text fields),
# in the order: [str, dex, stam, cha, man, app, per, int, wits]
ATTR_TEXT_FIELDS = [f"attrib{i}" for i in range(1, 10)]

# Abilities numeric fields (Talents 9, Skills 10, Knowledges 10) -> abilities1..abilities30
ABILITY_TEXT_FIELDS = [f"abilities{i}" for i in range(1, 31)]

def parse_characters(txt: str) -> List[Dict[str, Any]]:
    blocks = re.split(r"-{5,}Basic Info-{5,}\s*", txt)
    chars = []
    for block in blocks[1:]:
        def get(pattern, default=""):
            m = re.search(pattern, block, flags=re.IGNORECASE)
            return m.group(1).strip() if m else default
        
        name = get(r"Name:\s*(.+)")
        gender = get(r"Gender:\s*(.+)")
        concept = get(r"Concept:\s*(.+)")
        nature = get(r"Nature:\s*(.+)")
        demeanor = get(r"Demeanor:\s*(.+)")
        sect = get(r"Sect:\s*(.*)")
        clan = get(r"Clan:[ \t]*([^\n\r]*)")
        generation = get(r"Generation:\s*([^\n\r]+)")
        derangement = get(r"Derangement:\s*(.*)")
        
        def get_triplet(label):
            m = re.search(rf"{label}\s*--->.*\[\s*([0-9]+)\s*,\s*([0-9]+)\s*,\s*([0-9]+)\s*\]", block, flags=re.IGNORECASE)
            if m:
                return list(map(int, m.groups()))
            return [0,0,0]
        
        physical = get_triplet(r"physical")
        social = get_triplet(r"social")
        mental = get_triplet(r"mental")
        
        def get_list_after(label, default_len):
            m = re.search(rf"{label}\s*--->.*\[\s*([^\]]*)\]", block, flags=re.IGNORECASE)
            if m:
                nums = [s.strip() for s in m.group(1).split(",")]
                vals = []
                for s in nums:
                    try:
                        vals.append(int(s))
                    except:
                        pass
                if default_len and len(vals) < default_len:
                    vals = vals + [0]*(default_len-len(vals))
                return vals
            return [0]*default_len if default_len else []
        
        talents = get_list_after(r"talents", 9)
        skills = get_list_after(r"skills", 10)
        knowledges = get_list_after(r"knowledges", 10)
        
        virtues_vals = get_list_after(r"Virtues", 3)
        
        chars.append({
            "name": name,
            "gender": gender,
            "concept": concept,
            "nature": nature,
            "demeanor": demeanor,
            "sect": sect,
            "clan": clan,
            "generation": generation,
            "derangement": derangement,
            "attributes": {
                "physical": physical,  # [str, dex, stam]
                "social": social,      # [cha, man, app]
                "mental": mental       # [per, int, wits]
            },
            "abilities": {
                "talents": talents,
                "skills": skills,
                "knowledges": knowledges
            },
            "virtues": virtues_vals
        })
    return chars

def set_need_appearances(pdf):
    # Ensure /NeedAppearances so values show in most viewers
    if not pdf.Root.AcroForm:
        pdf.Root.AcroForm = PdfDict(NeedAppearances=PdfObject('true'))
    else:
        pdf.Root.AcroForm.update(PdfDict(NeedAppearances=PdfObject('true')))

def get_form_fields(obj, fields=None):
    # Recursively collect fields for --list-fields
    if fields is None:
        fields = {}
    if isinstance(obj, list):
        for i in obj:
            get_form_fields(i, fields)
    elif isinstance(obj, dict):
        if obj.get('/T'):
            name = obj['/T'][1:-1] if isinstance(obj['/T'], str) else obj['/T']
            fields[name] = obj
        if obj.get('/Kids'):
            get_form_fields(obj['/Kids'], fields)
    return fields


# ---- Dot filling config ----
# Heuristic mapping: first 45 plain dots correspond to 9 Attributes (5 dots each),
# next 150 plain dots correspond to 30 Abilities (5 dots each).
# If your sheet is different, adjust the OFFSETS below.
ATTR_DOT_OFFSET = 1          # dot1-based index of the first Attribute dot
ABIL_DOT_OFFSET = 45 + 1     # start of Abilities dots (immediately after 9*5)
DOTS_PER_TRAIT = 5

def mark_checkbox(field, on=True):
    # Typical appearance states: /Yes or /Off
    try:
        if on:
            field.update(PdfDict(V=PdfName.Yes, AS=PdfName.Yes))
        else:
            field.update(PdfDict(V=PdfName.Off, AS=PdfName.Off))
    except Exception:
        # Fallback string values
        field.update(PdfDict(V='Yes' if on else 'Off', AS='Yes' if on else 'Off'))

def set_plain_dots(fields_dict, start_idx, count, value):
    """
    Fill 'dotN' fields for a trait row.
    start_idx: dot number (1-based) of the first dot for this row.
    count: how many dots exist for the row (usually 5).
    value: how many dots to turn on (0..count).
    """
    for i in range(count):
        fname = f'dot{start_idx + i}'
        if fname in fields_dict:
            mark_checkbox(fields_dict[fname], on=(i < value))


def set_field(field, value):
    # Set either text value (/V) and default (/DV) as string
    try:
        field.update(PdfDict(V='{}'.format(value), DV='{}'.format(value)))
    except Exception:
        try:
            field.update(PdfDict(V=PdfObject('({})'.format(value)), DV=PdfObject('({})'.format(value))))
        except Exception:
            pass

def fill_character_into_pdf(template_path: str, out_path: str, char: Dict[str, Any]):
    pdf = PdfReader(template_path)
    set_need_appearances(pdf)
    fields_container = pdf.Root.AcroForm.Fields if hasattr(pdf.Root.AcroForm, 'Fields') and pdf.Root.AcroForm.Fields else []
    fields = get_form_fields(fields_container)
    
    # Basic fields
    for key, pdf_field in FIELD_MAP.items():
        if pdf_field in fields:
            set_field(fields[pdf_field], char.get(key, ""))
    
    # Attributes (text + dots)
    attr_values = char["attributes"]["physical"] + char["attributes"]["social"] + char["attributes"]["mental"]
    for i, val in enumerate(attr_values[:len(ATTR_TEXT_FIELDS)]):
        fname = ATTR_TEXT_FIELDS[i]
        if fname in fields:
            set_field(fields[fname], str(val))
        # dots for this attribute row
        set_plain_dots(fields, ATTR_DOT_OFFSET + i*DOTS_PER_TRAIT, DOTS_PER_TRAIT, int(val))

    # Abilities (text + dots)
    abil_values = char["abilities"]["talents"] + char["abilities"]["skills"] + char["abilities"]["knowledges"]
    abil_values = (abil_values + [0]*len(ABILITY_TEXT_FIELDS))[:len(ABILITY_TEXT_FIELDS)]
    for i, val in enumerate(abil_values):
        fname = ABILITY_TEXT_FIELDS[i]
        if fname in fields:
            set_field(fields[fname], str(val))
        set_plain_dots(fields, ABIL_DOT_OFFSET + i*DOTS_PER_TRAIT, DOTS_PER_TRAIT, int(val))

    # Willpower and Humanity (named dots if present)
    # If your TXT has willpower/humanity numbers, you can add them; for now we leave them zero.
    # Example to turn on 6 willpower dots:
    # for j in range(1, 11):
    #     fname = f'willdot{j}'
    #     if fname in fields:
    #         mark_checkbox(fields[fname], on=(j <= 6))

    # Save PDF
    PdfWriter().write(out_path, pdf)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--txt", help="Input .txt with characters")
    ap.add_argument("--pdf", required=True, help="Editable PDF template")
    ap.add_argument("--out", default="output", help="Output directory")
    ap.add_argument("--list-fields", action="store_true", help="List PDF field names and exit")
    args = ap.parse_args()

    os.makedirs(args.out, exist_ok=True)

    if args.list_fields:
        pdf = PdfReader(args.pdf)
        acro = getattr(pdf.Root, "AcroForm", None)
        fields_container = acro.Fields if (acro and hasattr(acro, "Fields") and acro.Fields) else []
        fields = get_form_fields(fields_container)
        print("# Fields found in PDF:")
        for k in sorted(fields.keys()):
            print(k)
        return

    if not args.txt:
        ap.error("--txt is required unless --list-fields is used")

    with open(args.txt, "r", encoding="utf-8") as f:
        text = f.read()

    chars = parse_characters(text)
    for char in chars:
        clan = char["clan"] if char["clan"] else "NoClan"
        safe_name = "".join(c for c in char["name"] if c not in r'\/:*?"<>|').strip()
        safe_clan = "".join(c for c in clan if c not in r'\/:*?"<>|').strip()
        out_name = f"{safe_name} - {safe_clan}.pdf"
        out_path = os.path.join(args.out, out_name)
        fill_character_into_pdf(args.pdf, out_path, char)
        print("Wrote:", out_path)

if __name__ == "__main__":
    main()
