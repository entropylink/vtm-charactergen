/*
 * fill.js — fill the real editable VtM PDF from a parsed character, using pdf-lib.
 * Runs in the browser (global VTMFill, PDFLib on window) and in Node
 * (module.exports; PDFLib passed in). Correct string encoding is handled by
 * pdf-lib, so the original "multi-word field renders blank" bug cannot recur.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.VTMFill = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // fillSheet(PDFLib, char, templateBytes, fieldMap, { flatten }) -> { bytes, warnings }
  //
  // Performance: pdf-lib's default save regenerates appearance streams for ALL
  // ~588 form fields, which is very slow on low-powered devices. Instead we load
  // with the fastest parser, bake appearances ONLY for the handful of fields we
  // actually fill, and skip the global regeneration on save. Checkboxes render
  // from their existing on/off appearance states, so they need no regeneration.
  async function fillSheet(PDFLib, char, templateBytes, fieldMap, opts) {
    opts = opts || {};
    var PDFDocument = PDFLib.PDFDocument;
    var pdf = await PDFDocument.load(templateBytes, {
      parseSpeed: PDFLib.ParseSpeeds.Fastest,
      updateMetadata: false,
    });
    var helv = await pdf.embedFont(PDFLib.StandardFonts.Helvetica);
    var form = pdf.getForm();
    var warnings = char.warnings ? char.warnings.slice() : [];

    function setText(name, val) {
      if (val === undefined || val === null || val === "") return;
      try {
        var f = form.getTextField(name);
        f.setText(String(val));
        f.updateAppearances(helv); // bake appearance now (fast path)
      } catch (e) {
        warnings.push("text field '" + name + "': " + e.message);
      }
    }

    function setCombo(name, val) {
      if (!val) return;
      try {
        var dd = form.getDropdown(name);
        var options = dd.getOptions();
        if (options.indexOf(String(val)) === -1) dd.addOptions([String(val)]);
        dd.select(String(val));
        dd.updateAppearances(helv);
      } catch (e) {
        // Fall back to treating it as a text field.
        try {
          var tf = form.getTextField(name);
          tf.setText(String(val));
          tf.updateAppearances(helv);
        } catch (e2) {
          warnings.push("combo '" + name + "': " + e.message);
        }
      }
    }

    // Turn on the first n of a list of checkbox field names; off for the rest.
    function checkN(dotNames, n) {
      if (!dotNames) return;
      for (var i = 0; i < dotNames.length; i++) {
        try {
          var cb = form.getCheckBox(dotNames[i]);
          if (i < n) cb.check();
          else cb.uncheck();
        } catch (e) {
          warnings.push("dot '" + dotNames[i] + "': " + e.message);
        }
      }
    }

    // ---- Identity ----
    var textMap = fieldMap.text; // {name:'Name', concept:'concept', ...}
    var types = fieldMap.fieldTypes || {};
    Object.keys(textMap).forEach(function (key) {
      var fname = textMap[key];
      var val = char[key];
      if (types[fname] === "combobox") setCombo(fname, val);
      else setText(fname, val);
    });

    // ---- Attributes: numeric text + dots ----
    fieldMap.attributes.forEach(function (a) {
      var v = char.attrs[a.name] || 0;
      setText(a.anchor, v);
      checkN(a.dots, v);
    });

    // ---- Abilities: write the name on the blank line + fill dots ----
    var cats = ["talents", "skills", "knowledges"];
    cats.forEach(function (cat) {
      var lines = fieldMap.abilities[cat]; // sheet rows (10 each)
      var list = char.abilities[cat] || []; // parsed {name,value}
      for (var i = 0; i < lines.length; i++) {
        var item = list[i];
        if (!item) continue; // extra blank rows stay empty
        // 4+ dots carry a specialty on the write-in line: "Brawl (Grappling)"
        var label = item.name + (item.spec ? " (" + item.spec + ")" : "");
        if (item.name) setText(lines[i].line, label);
        checkN(lines[i].dots, item.value);
      }
    });

    // ---- Disciplines: name combo + dots ----
    fieldMap.disciplines.forEach(function (slot, i) {
      var d = char.disciplines[i];
      if (!d) return;
      if (d.name) setCombo(slot.line, d.name);
      checkN(slot.dots, d.value);
    });

    // ---- Backgrounds: name combo + dots ----
    (fieldMap.backgrounds || []).forEach(function (slot, i) {
      var b = (char.backgrounds || [])[i];
      if (!b) return;
      if (b.name) setCombo(slot.line, b.name);
      checkN(slot.dots, b.value);
    });

    // ---- Merits & Flaws: name combo + point-cost combo on the same row ----
    (fieldMap.merits || []).forEach(function (slot, i) {
      var m = (char.merits || [])[i];
      if (!m) return;
      setCombo(slot.line, m.name);
      setCombo(slot.cost, String(m.cost));
    });
    (fieldMap.flaws || []).forEach(function (slot, i) {
      var f = (char.flaws || [])[i];
      if (!f) return;
      setCombo(slot.line, f.name);
      setCombo(slot.cost, String(f.cost));
    });

    // ---- Virtues ----
    fieldMap.virtues.forEach(function (v) {
      checkN(v.dots, char.virtues[v.name] || 0);
    });

    // ---- Willpower, Humanity, Blood Pool ----
    checkN(fieldMap.willpower, char.willpower || 0);
    if (fieldMap.willpowerBoxes) checkN(fieldMap.willpowerBoxes, char.willpower || 0);
    checkN(fieldMap.humanity, char.humanity || 0);
    if (fieldMap.bloodpool && char.bloodPool) checkN(fieldMap.bloodpool, char.bloodPool);

    // Flatten (bake fields into static content). This regenerates appearances
    // for every field first (flatten needs them), so it is heavier than the
    // editable fast-path — but it's an explicit opt-in and quick on real
    // hardware. The editable path below stays fast by skipping global update.
    // objectsPerTick stays Infinity: pdf-lib's tick yielding uses setTimeout,
    // which hidden/throttled tabs clamp to ~1s per tick — the UI yields once
    // per sheet instead (see framePause in app.ui.js).
    if (opts.flatten) {
      form.flatten();
      var flatBytes = await pdf.save({ objectsPerTick: Infinity });
      return { bytes: flatBytes, warnings: warnings };
    }

    var bytes = await pdf.save({
      updateFieldAppearances: false,
      objectsPerTick: Infinity,
    });
    return { bytes: bytes, warnings: warnings };
  }

  // Build a filesystem-safe "<Name> - <Clan>.pdf".
  function outName(char) {
    function safe(s) {
      return String(s || "").replace(/[\\\/:*?"<>|]/g, "").trim();
    }
    var clan = safe(char.clan) || "NoClan";
    return (safe(char.name) || "Unnamed") + " - " + clan + ".pdf";
  }

  return { fillSheet: fillSheet, outName: outName };
});
