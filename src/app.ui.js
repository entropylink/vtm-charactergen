/* app.ui.js — wires generate + paste modes to the fill engine, fully client-side.
   v2: reroll/lock/edit per card, reproducible seeds, localStorage persistence,
   combined single-PDF download, weakness/backgrounds/merits on the cards. */
(function () {
  "use strict";

  var VERSION = "2.3.0";
  var STORE_KEY = "vtm-toon-studio.v2";
  var STORE_KEYS_OLD = ["vtm-toon-studio.v1"]; // migrate forward from these
  var SCHEMA = 2;

  var I18N = {
    en: {
      tagline: "Roll random Vampire characters and get real, filled sheets.",
      modeGenerate: "Generate", modePaste: "Paste text",
      clan: "Clan / Bloodline", generation: "Generation", howMany: "How many",
      seed: "Seed (optional)", seedHint: "Same seed + settings = same coterie.",
      newSeed: "New random seed",
      generate: "Generate", generating: "Rolling…",
      randomAny: "Random — any lineage", randomClan: "Random clan",
      randomBloodline: "Random bloodline", clansGroup: "Clans", bloodlinesGroup: "Bloodlines",
      randomGen: "Random",
      inputLabel: "Paste your generator output",
      placeholder: "Paste the .txt from your VtM random character generator here…",
      fill: "Fill sheets", sample: "Load sample", clear: "Clear",
      loadFile: "…or load a .txt file",
      format: "Download format", editable: "Editable PDF", flattened: "Flattened PDF",
      formatHint: "Uses MrGone's fan-made editable sheet. Flattened bakes the values in (print-ready, not editable).",
      downloadAll: "Download all (.zip)", downloadPdf: "Download all (one PDF)",
      combining: "Combining…", parsed: "characters",
      download: "Download", preview: "Preview", hide: "Hide",
      reroll: "Reroll", lock: "Lock", unlock: "Unlock", edit: "Edit",
      apply: "Apply", cancel: "Cancel",
      nature: "Nature", demeanor: "Demeanor", concept: "Concept", gen: "Generation",
      weaknessL: "Weakness", backgroundsL: "Backgrounds", meritsL: "Merits", flawsL: "Flaws",
      offsheet: "Not on sheet:", sect: "Sect", derangement: "Derangement", gender: "Gender",
      warnings: "Notes & warnings",
      privacy: "100% in your browser. Nothing is uploaded — your data never leaves this device.",
      noparse: "Couldn't find any characters. Check the format and try again.",
      working: "Filling…",
      print: "Print", printAll: "Print all", undo: "Undo",
      exportJson: "Export .json", importJson: "Import .json", useOwnSheet: "Use my own sheet",
      importBad: "That file isn't a valid coterie export.",
      tplChecking: "Checking sheet…", tplOk: "✓ Using your uploaded sheet.",
      tplBad: "That PDF isn't the expected editable sheet.",
      noSheet: "No sheet PDF loaded. Cards work fully; to export filled character sheets, load your own copy of MrGone's free editable sheet (\"Vampire Revised 1-Page (Blank Skills, Editable)\" from mrgone.rocksolidshells.com) with \"Use my own sheet\".",
      attrsL: "Attributes", talentsL: "Talents", skillsL: "Skills", knowledgesL: "Knowledges",
      disciplinesL: "Disciplines", virtuesL: "Virtues", derivedL: "Willpower / Humanity",
      willpowerS: "Willpower", humanityS: "Humanity",
      conscience: "Conscience", self_control: "Self-Control", courage: "Courage",
      unsupportedMsg: "This tool needs a modern browser. Please update Chrome, Edge, Firefox, or Safari.",
      notOfficial: "Unofficial, fan-made — not official World of Darkness material, and not published or endorsed by Paradox Interactive. Free to use, never sold.",
    },
    es: {
      tagline: "Crea personajes de Vampiro al azar y obtén hojas reales rellenadas.",
      modeGenerate: "Generar", modePaste: "Pegar texto",
      clan: "Clan / Linaje", generation: "Generación", howMany: "Cuántos",
      seed: "Semilla (opcional)", seedHint: "Misma semilla + ajustes = misma camarilla.",
      newSeed: "Nueva semilla aleatoria",
      generate: "Generar", generating: "Creando…",
      randomAny: "Aleatorio — cualquier linaje", randomClan: "Clan aleatorio",
      randomBloodline: "Linaje aleatorio", clansGroup: "Clanes", bloodlinesGroup: "Linajes",
      randomGen: "Aleatoria",
      inputLabel: "Pega la salida de tu generador",
      placeholder: "Pega aquí el .txt de tu generador aleatorio de personajes de VtM…",
      fill: "Rellenar hojas", sample: "Cargar ejemplo", clear: "Limpiar",
      loadFile: "…o carga un archivo .txt",
      format: "Formato de descarga", editable: "PDF editable", flattened: "PDF aplanado",
      formatHint: "Usa la hoja fan-made editable de MrGone. El aplanado fija los valores (listo para imprimir, no editable).",
      downloadAll: "Descargar todo (.zip)", downloadPdf: "Descargar todo (un PDF)",
      combining: "Combinando…", parsed: "personajes",
      download: "Descargar", preview: "Vista previa", hide: "Ocultar",
      reroll: "Repetir", lock: "Fijar", unlock: "Soltar", edit: "Editar",
      apply: "Aplicar", cancel: "Cancelar",
      nature: "Naturaleza", demeanor: "Conducta", concept: "Concepto", gen: "Generación",
      weaknessL: "Debilidad", backgroundsL: "Trasfondos", meritsL: "Méritos", flawsL: "Defectos",
      offsheet: "Fuera de la hoja:", sect: "Secta", derangement: "Trastorno", gender: "Género",
      warnings: "Notas y advertencias",
      privacy: "100% en tu navegador. No se sube nada — tus datos nunca salen de este dispositivo.",
      noparse: "No se encontraron personajes. Revisa el formato e inténtalo de nuevo.",
      working: "Rellenando…",
      print: "Imprimir", printAll: "Imprimir todo", undo: "Deshacer",
      exportJson: "Exportar .json", importJson: "Importar .json", useOwnSheet: "Usar mi hoja",
      importBad: "Ese archivo no es una exportación válida de camarilla.",
      tplChecking: "Revisando hoja…", tplOk: "✓ Usando tu hoja subida.",
      tplBad: "Ese PDF no es la hoja editable esperada.",
      noSheet: "No hay PDF de hoja cargado. Las tarjetas funcionan completas; para exportar fichas rellenadas, carga tu propia copia de la hoja editable gratuita de MrGone (\"Vampire Revised 1-Page (Blank Skills, Editable)\" en mrgone.rocksolidshells.com) con \"Usar mi hoja\".",
      attrsL: "Atributos", talentsL: "Talentos", skillsL: "Técnicas", knowledgesL: "Conocimientos",
      disciplinesL: "Disciplinas", virtuesL: "Virtudes", derivedL: "Fuerza de Voluntad / Humanidad",
      willpowerS: "F. Voluntad", humanityS: "Humanidad",
      conscience: "Conciencia", self_control: "Autocontrol", courage: "Coraje",
      unsupportedMsg: "Esta herramienta necesita un navegador moderno. Actualiza Chrome, Edge, Firefox o Safari.",
      notOfficial: "No oficial, hecho por fans — no es material oficial de World of Darkness, ni publicado o respaldado por Paradox Interactive. Gratis, nunca a la venta.",
    },
  };

  var lang = "en";
  var state = { chars: [], results: [], format: "editable", mode: "generate" };
  var templateBytes = null;        // active sheet PDF bytes (built-in or uploaded)
  var builtinTemplate = null;      // the bundled sheet (for reset)
  var undoStack = {};              // card index -> previous character (for reroll undo)
  var fieldMap = window.VTM_FIELD_MAP;

  function b64ToBytes(b64) {
    var bin = atob(b64), len = bin.length, bytes = new Uint8Array(len);
    for (var i = 0; i < len; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }
  function t(key) { return I18N[lang][key] || key; }
  function $(sel) { return document.querySelector(sel); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>]/g, function (m) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;" }[m];
    });
  }

  // Parsed (paste-mode) characters lack the newer fields — enrich from the
  // generator's canonical tables so their sheets are just as complete.
  function enrich(c) {
    var G = window.VTMGenerator;
    if (!c.weakness) c.weakness = G.WEAKNESSES[c.clan] || "";
    if (!c.path) c.path = "Humanity";
    if (!c.bloodPool) {
      var b = G.BLOOD_BY_GEN[c.generationNum || 13] || G.BLOOD_BY_GEN[13];
      c.bloodPool = b.pool; c.ppt = b.ppt;
    }
    return c;
  }

  // ---- persistence (versioned key + forward migration) ----
  function persist() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        schema: SCHEMA,
        lang: lang, mode: state.mode, format: state.format,
        clan: $("#clanSel").value, gen: $("#genSel").value,
        count: $("#countInp").value, seed: $("#seedInp").value,
        locked: state.results.filter(function (r) { return r.locked; }).map(function (r) { return r.char; }),
      }));
    } catch (e) { /* storage may be unavailable (private mode) */ }
  }
  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return migrate(JSON.parse(raw));
      // migrate forward from an older schema key, then remove it
      for (var i = 0; i < STORE_KEYS_OLD.length; i++) {
        var old = localStorage.getItem(STORE_KEYS_OLD[i]);
        if (old) {
          var data = migrate(JSON.parse(old));
          localStorage.removeItem(STORE_KEYS_OLD[i]);
          return data;
        }
      }
    } catch (e) { /* ignore */ }
    return null;
  }
  // Bring any older saved shape up to the current schema.
  function migrate(data) {
    if (!data) return data;
    if (!data.schema) data.schema = 1; // v1 had no schema field
    // v1 -> v2: locked characters gained weakness/path/bloodPool; enrich() backfills them.
    if (data.schema < 2 && data.locked) data.locked.forEach(enrich);
    data.schema = SCHEMA;
    return data;
  }

  // ---- rendering ----
  function traitSummary(c) {
    var a = c.attrs;
    return [
      ["STR", a.strength], ["DEX", a.dexterity], ["STA", a.stamina],
      ["CHA", a.charisma], ["MAN", a.manipulation], ["APP", a.appearance],
      ["PER", a.perception], ["INT", a.intelligence], ["WIT", a.wits],
    ];
  }

  function renderCards() {
    var grid = $("#results");
    grid.innerHTML = "";
    state.results.forEach(function (r, i) {
      var c = r.char;
      var card = el("div", "card" + (r.locked ? " locked" : ""));

      var h = el("h3");
      h.appendChild(el("span", null, (r.locked ? "🔒 " : "") + (c.name || "Unnamed")));
      h.appendChild(el("span", "clan", c.clan || ""));
      card.appendChild(h);

      var meta = el("div", "meta");
      meta.innerHTML =
        "<b>" + t("concept") + ":</b> " + esc(c.concept) +
        " · <b>" + t("nature") + ":</b> " + esc(c.nature) +
        " · <b>" + t("demeanor") + ":</b> " + esc(c.demeanor) +
        " · <b>" + t("gen") + ":</b> " + esc(c.generation);
      card.appendChild(meta);

      var traits = el("div", "traits");
      traitSummary(c).forEach(function (p) {
        var chip = el("span", "chip");
        chip.innerHTML = p[0] + " <b>" + esc(p[1]) + "</b>";
        traits.appendChild(chip);
      });
      c.disciplines.forEach(function (d) {
        var chip = el("span", "chip");
        chip.innerHTML = esc(d.name) + " <b>" + esc(d.value) + "</b>";
        traits.appendChild(chip);
      });
      card.appendChild(traits);

      // weakness + backgrounds + merits/flaws
      if (c.weakness) {
        var wk = el("div", "meta");
        wk.innerHTML = "<b>" + t("weaknessL") + ":</b> " + esc(c.weakness);
        card.appendChild(wk);
      }
      var extraBits = [];
      if (c.backgrounds && c.backgrounds.length)
        extraBits.push("<b>" + t("backgroundsL") + ":</b> " +
          c.backgrounds.map(function (b) { return esc(b.name) + " " + esc(b.value); }).join(", "));
      if (c.merits && c.merits.length)
        extraBits.push("<b>" + t("meritsL") + ":</b> " +
          c.merits.map(function (m) { return esc(m.name) + " (" + esc(m.cost) + ")"; }).join(", "));
      if (c.flaws && c.flaws.length)
        extraBits.push("<b>" + t("flawsL") + ":</b> " +
          c.flaws.map(function (f) { return esc(f.name) + " (" + esc(f.cost) + ")"; }).join(", "));
      if (extraBits.length) {
        var ex = el("div", "meta");
        ex.innerHTML = extraBits.join(" · ");
        card.appendChild(ex);
      }

      var extras = [];
      if (c.sect) extras.push(t("sect") + ": " + c.sect);
      if (c.gender) extras.push(t("gender") + ": " + c.gender);
      if (c.derangement && c.derangement.toLowerCase() !== "none")
        extras.push(t("derangement") + ": " + c.derangement);
      if (extras.length) card.appendChild(el("div", "offsheet", t("offsheet") + " " + extras.join(" · ")));

      var actions = el("div", "cardactions");
      var dl = el("button", "btn primary", t("download"));
      dl.onclick = function () { downloadOne(i); };
      var pv = el("button", "btn ghost", t("preview"));
      pv.onclick = function () { openPreview(i); };
      var pr = el("button", "btn ghost", t("print"));
      pr.onclick = function () { printOne(i); };
      if (!r.bytes) {
        dl.disabled = pv.disabled = pr.disabled = true;
        dl.title = pv.title = pr.title = t("noSheet");
      }
      var rr = el("button", "btn ghost", undoStack[i] ? t("undo") : t("reroll"));
      rr.onclick = function () { if (undoStack[i]) undoReroll(i); else rerollOne(i, rr); };
      var lk = el("button", "btn ghost", r.locked ? t("unlock") : t("lock"));
      lk.onclick = function () { r.locked = !r.locked; persist(); renderCards(); };
      var ed = el("button", "btn ghost", t("edit"));
      ed.onclick = function () { toggleEdit(i, card, ed); };
      [dl, pv, pr, rr, lk, ed].forEach(function (b) { actions.appendChild(b); });
      card.appendChild(actions);

      grid.appendChild(card);
    });
    var any = state.results.length > 0;
    var pdfOk = any && !!templateBytes;
    $("#downloadAll").disabled = !pdfOk;
    $("#downloadPdf").disabled = !pdfOk;
    $("#printAll").disabled = !pdfOk;
    $("#exportBtn").disabled = !any;
    if (!templateBytes) $("#templateStatus").textContent = t("noSheet");
    $("#count").textContent = any ? state.results.length + " " + t("parsed") : "";
    renderWarnings();
  }

  function renderWarnings() {
    var box = $("#warnings");
    var items = [];
    state.results.forEach(function (r) {
      (r.warnings || []).forEach(function (w) { items.push((r.char.name || "?") + ": " + w); });
    });
    if (!items.length) { box.classList.add("hidden"); return; }
    box.classList.remove("hidden");
    box.innerHTML = "";
    box.appendChild(el("h4", null, t("warnings")));
    var ul = el("ul");
    items.forEach(function (w) { ul.appendChild(el("li", null, w)); });
    box.appendChild(ul);
  }

  // ---- fill (shared by generate + paste + reroll + edit) ----
  // Yield the main thread between CPU-heavy pdf-lib fills so the browser can
  // paint and handle input. MessageChannel macrotasks are never throttled
  // (setTimeout is clamped to ~1s in hidden tabs; rAF may not fire at all).
  function framePause() {
    return new Promise(function (resolve) {
      var mc = new MessageChannel();
      mc.port1.onmessage = function () { resolve(); };
      mc.port2.postMessage(0);
    });
  }

  async function fillOne(char) {
    enrich(char);
    // Without a sheet PDF the cards still work end to end; PDF bytes are
    // simply absent until the user loads a compatible sheet.
    if (!templateBytes) {
      return { char: char, bytes: null, warnings: [], url: null, locked: false };
    }
    var res = await window.VTMFill.fillSheet(
      window.PDFLib, char, templateBytes, fieldMap,
      { flatten: state.format === "flattened" }
    );
    return { char: char, bytes: res.bytes, warnings: res.warnings, url: null, locked: false };
  }

  function dropUrl(r) { if (r.url) { URL.revokeObjectURL(r.url); r.url = null; } }

  async function runFillChars(newChars) {
    // locked cards always survive; unlocked are replaced
    var kept = state.results.filter(function (r) { return r.locked; });
    state.results.filter(function (r) { return !r.locked; }).forEach(dropUrl);
    state.results = kept;
    for (var i = 0; i < newChars.length; i++) {
      await framePause();
      state.results.push(await fillOne(newChars[i]));
    }
    renderCards();
    persist();
  }

  async function refillAll() {
    for (var i = 0; i < state.results.length; i++) {
      var r = state.results[i];
      await framePause();
      dropUrl(r);
      if (!templateBytes) { r.bytes = null; r.warnings = []; continue; }
      var res = await window.VTMFill.fillSheet(
        window.PDFLib, r.char, templateBytes, fieldMap,
        { flatten: state.format === "flattened" }
      );
      r.bytes = res.bytes; r.warnings = res.warnings;
    }
    renderCards();
  }

  async function withBusy(btn, busyKey, idleKey, fn) {
    btn.disabled = true;
    btn.textContent = t(busyKey);
    try { await fn(); } finally { btn.disabled = false; btn.textContent = t(idleKey); }
  }

  function doGenerate() {
    var clan = $("#clanSel").value;
    var gen = $("#genSel").value;
    var n = Math.max(1, Math.min(20, parseInt($("#countInp").value, 10) || 1));
    var seedInp = $("#seedInp");
    if (!seedInp.value.trim()) {
      seedInp.value = Math.random().toString(36).slice(2, 8); // show the seed used
    }
    var chars = window.VTMGenerator.generateMany(clan, gen, n, seedInp.value.trim());
    withBusy($("#genBtn"), "generating", "generate", function () { return runFillChars(chars); });
  }

  function doFillFromPaste() {
    var chars = window.VTMParser.parseCharacters($("#input").value);
    if (!chars.length) { flash(t("noparse")); return; }
    withBusy($("#fillBtn"), "working", "fill", function () { return runFillChars(chars); });
  }

  async function rerollOne(i, btn) {
    var old = state.results[i];
    // avoid first/last names already on the board
    var used = { usedFirst: {}, usedLast: {} };
    state.results.forEach(function (r, idx) {
      if (idx === i) return;
      var parts = (r.char.name || "").split(" ");
      if (parts.length) used.usedFirst[parts[0]] = true;
      if (parts.length > 1) used.usedLast[parts.slice(1).join(" ")] = true;
    });
    var c = window.VTMGenerator.generateCharacter(old.char.clan, old.char.generation, used);
    await withBusy(btn, "generating", "reroll", async function () {
      undoStack[i] = old.char;             // remember for one-step undo
      dropUrl(old);
      var fresh = await fillOne(c);
      fresh.locked = old.locked;
      state.results[i] = fresh;
    });
    renderCards();
    persist();
  }

  async function undoReroll(i) {
    var prev = undoStack[i];
    if (!prev) return;
    delete undoStack[i];
    var old = state.results[i];
    dropUrl(old);
    var restored = await fillOne(prev);
    restored.locked = old.locked;
    state.results[i] = restored;
    renderCards();
    persist();
  }

  // ---- inline character editor (identity text + full stat steppers) ----
  var ATTR_ORDER = [
    ["strength", "STR"], ["dexterity", "DEX"], ["stamina", "STA"],
    ["charisma", "CHA"], ["manipulation", "MAN"], ["appearance", "APP"],
    ["perception", "PER"], ["intelligence", "INT"], ["wits", "WIT"],
  ];

  function toggleEdit(i, card, btn) {
    var existing = card.querySelector(".editform");
    if (existing) { existing.remove(); btn.textContent = t("edit"); return; }
    var r = state.results[i], c = r.char;
    var form = el("div", "editform");

    // identity text rows
    var fields = [["name", c.name], ["concept", c.concept], ["nature", c.nature],
      ["demeanor", c.demeanor], ["generation", c.generation]];
    var labels = {
      name: lang === "es" ? "Nombre" : "Name", concept: t("concept"),
      nature: t("nature"), demeanor: t("demeanor"), generation: t("gen"),
    };
    var inputs = {};
    fields.forEach(function (f) {
      var wrapEl = el("label", "editrow");
      wrapEl.appendChild(el("span", null, labels[f[0]]));
      var inp = el("input");
      inp.value = f[1] || "";
      inputs[f[0]] = inp;
      wrapEl.appendChild(inp);
      form.appendChild(wrapEl);
    });

    // numeric steppers: value lives on `getter/setter`, cap [min,max]
    function stepper(label, get, set, min, max) {
      var row = el("div", "stepper");
      row.appendChild(el("span", "lab", label));
      var ctl = el("div", "ctl");
      var minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", "-1 " + label);
      var val = el("span", "val", String(get()));
      var plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", "+1 " + label);
      minus.onclick = function () { if (get() > min) { set(get() - 1); val.textContent = get(); } };
      plus.onclick = function () { if (get() < max) { set(get() + 1); val.textContent = get(); } };
      ctl.appendChild(minus); ctl.appendChild(val); ctl.appendChild(plus);
      row.appendChild(ctl);
      return row;
    }
    function section(titleKey, rows) {
      form.appendChild(el("h5", null, t(titleKey)));
      var g = el("div", "editgrid");
      rows.forEach(function (row) { g.appendChild(row); });
      form.appendChild(g);
    }

    section("attrsL", ATTR_ORDER.map(function (a) {
      return stepper(a[1], function () { return c.attrs[a[0]]; }, function (v) { c.attrs[a[0]] = v; }, 1, 5);
    }));
    ["talents", "skills", "knowledges"].forEach(function (cat) {
      section(cat + "L", c.abilities[cat].filter(function (x) { return x.name; }).map(function (x) {
        return stepper(x.name, function () { return x.value; }, function (v) {
          x.value = v; if (v >= 4 && !x.spec) x.spec = "—"; if (v < 4) delete x.spec;
        }, 0, 5);
      }));
    });
    section("disciplinesL", c.disciplines.map(function (d) {
      return stepper(d.name, function () { return d.value; }, function (v) { d.value = v; }, 0, 5);
    }));
    section("virtuesL", ["conscience", "self_control", "courage"].map(function (v) {
      return stepper(t(v), function () { return c.virtues[v]; }, function (x) { c.virtues[v] = x; }, 1, 5);
    }));
    section("derivedL", [
      stepper(t("willpowerS"), function () { return c.willpower; }, function (v) { c.willpower = v; }, 1, 10),
      stepper(t("humanityS"), function () { return c.humanity; }, function (v) { c.humanity = v; }, 0, 10),
    ]);

    var row = el("div", "editactions");
    var ok = el("button", "btn primary", t("apply"));
    ok.onclick = async function () {
      c.name = inputs.name.value.trim() || c.name;
      c.concept = inputs.concept.value.trim();
      c.nature = inputs.nature.value.trim();
      c.demeanor = inputs.demeanor.value.trim();
      c.generation = inputs.generation.value.trim() || c.generation;
      c.generationNum = parseInt(c.generation, 10) || c.generationNum;
      var b = window.VTMGenerator.BLOOD_BY_GEN[c.generationNum] || window.VTMGenerator.BLOOD_BY_GEN[13];
      c.bloodPool = b.pool; c.ppt = b.ppt;
      await withBusy(ok, "working", "apply", async function () {
        dropUrl(r);
        if (!templateBytes) { r.bytes = null; r.warnings = []; return; }
        var res = await window.VTMFill.fillSheet(window.PDFLib, c, templateBytes, fieldMap,
          { flatten: state.format === "flattened" });
        r.bytes = res.bytes; r.warnings = res.warnings;
      });
      renderCards();
      persist();
    };
    var no = el("button", "btn ghost", t("cancel"));
    no.onclick = function () { form.remove(); btn.textContent = t("edit"); };
    row.appendChild(ok); row.appendChild(no);
    form.appendChild(row);
    card.insertBefore(form, card.querySelector(".cardactions"));
    btn.textContent = t("hide");
  }

  // ---- downloads ----
  function blobUrl(i) {
    var r = state.results[i];
    if (!r.url) r.url = URL.createObjectURL(new Blob([r.bytes], { type: "application/pdf" }));
    return r.url;
  }
  function downloadBlob(blob, name) {
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }
  function downloadOne(i) {
    var a = document.createElement("a");
    a.href = blobUrl(i);
    a.download = window.VTMFill.outName(state.results[i].char);
    document.body.appendChild(a); a.click(); a.remove();
  }
  // Open the filled sheet in a new tab (full-size, browser PDF viewer).
  function openPreview(i) {
    window.open(blobUrl(i), "_blank");
  }
  // Print one sheet: open it in a new tab and trigger the print dialog.
  function printOne(i) {
    var w = window.open(blobUrl(i), "_blank");
    if (w) w.addEventListener("load", function () { try { w.print(); } catch (e) { /* user can print manually */ } });
  }
  // Print all: build the combined PDF, open it, and invoke print.
  async function printAll() {
    var blob = await buildCombinedPdf($("#printAll"));
    if (!blob) return;
    var w = window.open(URL.createObjectURL(blob), "_blank");
    if (w) w.addEventListener("load", function () { try { w.print(); } catch (e) { /* manual */ } });
  }
  async function downloadAllZip() {
    if (!state.results.length) return;
    var zip = new window.JSZip();
    state.results.forEach(function (r) { zip.file(window.VTMFill.outName(r.char), r.bytes); });
    var blob = await zip.generateAsync({ type: "blob" });
    downloadBlob(blob, "vtm-sheets.zip");
  }
  // Build one combined, print-ready PDF (each sheet flattened — editable form
  // fields can't be merged because their names collide). Returns a Blob.
  async function buildCombinedPdf(btn) {
    if (!state.results.length) return null;
    var PDFLib = window.PDFLib;
    var blob = null;
    await withBusy(btn, "combining", btn.id === "printAll" ? "printAll" : "downloadPdf", async function () {
      var merged = await PDFLib.PDFDocument.create();
      for (var i = 0; i < state.results.length; i++) {
        var r = state.results[i];
        await framePause();
        var bytes = r.bytes;
        if (state.format !== "flattened") {
          var res = await window.VTMFill.fillSheet(PDFLib, r.char, templateBytes, fieldMap, { flatten: true });
          bytes = res.bytes;
        }
        var doc = await PDFLib.PDFDocument.load(bytes, { parseSpeed: PDFLib.ParseSpeeds.Fastest });
        var pages = await merged.copyPages(doc, doc.getPageIndices());
        pages.forEach(function (p) { merged.addPage(p); });
      }
      var out = await merged.save({ objectsPerTick: Infinity });
      blob = new Blob([out], { type: "application/pdf" });
    });
    return blob;
  }
  async function downloadCombinedPdf() {
    var blob = await buildCombinedPdf($("#downloadPdf"));
    if (blob) downloadBlob(blob, "vtm-coterie.pdf");
  }

  // ---- export / import a whole coterie as JSON ----
  function exportCoterie() {
    if (!state.results.length) return;
    var payload = {
      app: "vtm-toon-studio", schema: SCHEMA, version: VERSION, exported: new Date().toISOString(),
      characters: state.results.map(function (r) { return r.char; }),
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    downloadBlob(blob, "vtm-coterie.json");
  }
  // Imported coterie JSON is untrusted input. renderCards() interpolates trait
  // values and costs straight into innerHTML, so coerce every one of those
  // numeric fields to a real Number here — a malicious export then can't smuggle
  // markup onto the page (the esc() calls in renderCards are a second defense).
  function coerceTraits(c) {
    if (!c) return c;
    if (c.attrs) Object.keys(c.attrs).forEach(function (k) { c.attrs[k] = Number(c.attrs[k]) || 0; });
    (c.disciplines || []).forEach(function (d) { d.value = Number(d.value) || 0; });
    (c.backgrounds || []).forEach(function (b) { b.value = Number(b.value) || 0; });
    (c.merits || []).forEach(function (m) { m.cost = Number(m.cost) || 0; });
    (c.flaws || []).forEach(function (f) { f.cost = Number(f.cost) || 0; });
    return c;
  }
  function importCoterie(file) {
    var reader = new FileReader();
    reader.onload = function () {
      var data;
      try { data = JSON.parse(reader.result); } catch (e) { flash(t("importBad")); return; }
      var chars = data && data.characters;
      if (!Array.isArray(chars) || !chars.length || !chars[0].attrs) { flash(t("importBad")); return; }
      chars.forEach(coerceTraits);
      chars.forEach(enrich);
      withBusy($("#genBtn"), "working", "generate", function () { return runFillChars(chars); });
    };
    reader.readAsText(file);
  }

  // ---- use your own copy of the sheet (same field layout) ----
  async function useTemplate(file) {
    var status = $("#templateStatus");
    status.textContent = t("tplChecking");
    try {
      var buf = new Uint8Array(await file.arrayBuffer());
      var doc = await window.PDFLib.PDFDocument.load(buf, { parseSpeed: window.PDFLib.ParseSpeeds.Fastest });
      var names = {};
      doc.getForm().getFields().forEach(function (f) { names[f.getName()] = true; });
      // must carry the fields this app writes to
      var required = ["Name", "attrib1", "attrib9", "abilities1", "abilities30",
        "dot1", "dot423", "disciplines1", "willdot1", "hdot1", "check11", "weakness"];
      var ok = required.every(function (n) { return names[n]; });
      if (!ok) { status.textContent = t("tplBad"); return; }
      templateBytes = buf;
      status.textContent = t("tplOk");
      if (state.results.length) { await refillAll(); status.textContent = t("tplOk"); }
    } catch (e) {
      status.textContent = t("tplBad");
    }
  }

  // ---- helpers ----
  function flash(msg) {
    var box = $("#warnings");
    box.classList.remove("hidden");
    box.innerHTML = "";
    box.appendChild(el("h4", null, t("warnings")));
    box.appendChild(el("div", null, msg));
  }

  function populateSelects() {
    var G = window.VTMGenerator;
    var clanSel = $("#clanSel");
    var prevClan = clanSel.value || "RandomClan";
    clanSel.innerHTML = "";
    clanSel.appendChild(new Option(t("randomAny"), "RandomAny"));
    clanSel.appendChild(new Option(t("randomClan"), "RandomClan"));
    clanSel.appendChild(new Option(t("randomBloodline"), "RandomBloodline"));
    var gc = document.createElement("optgroup");
    gc.label = t("clansGroup");
    G.CLAN_LIST.forEach(function (c) { gc.appendChild(new Option(c, c)); });
    clanSel.appendChild(gc);
    var gb = document.createElement("optgroup");
    gb.label = t("bloodlinesGroup");
    G.BLOODLINE_LIST.forEach(function (c) { gb.appendChild(new Option(c, c)); });
    clanSel.appendChild(gb);
    clanSel.value = prevClan;

    var genSel = $("#genSel");
    var prevGen = genSel.value || "Random";
    genSel.innerHTML = "";
    genSel.appendChild(new Option(t("randomGen"), "Random"));
    G.GENERATIONS.forEach(function (g) { genSel.appendChild(new Option(g, g)); });
    genSel.value = prevGen;
  }

  function setMode(mode) {
    state.mode = mode;
    $("#genPanel").classList.toggle("hidden", mode !== "generate");
    $("#pastePanel").classList.toggle("hidden", mode !== "paste");
    document.querySelectorAll("#modeSeg button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.mode === mode);
    });
  }
  function setFormat(fmt) {
    state.format = fmt;
    document.querySelectorAll("#formatSeg button").forEach(function (x) {
      x.classList.toggle("active", x.dataset.fmt === fmt);
    });
  }

  // ---- i18n ----
  function applyLang() {
    document.querySelectorAll("[data-i18n]").forEach(function (n) {
      n.textContent = t(n.getAttribute("data-i18n"));
    });
    $("#input").placeholder = t("placeholder");
    $("#seedReset").title = t("newSeed");
    populateSelects(); // rebuild option/optgroup labels in the current language
    document.querySelectorAll(".langtoggle button").forEach(function (b) {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
    if (state.results.length) renderCards();
  }

  // Feature-detect the APIs the app relies on; show a friendly notice if the
  // browser is too old rather than failing silently.
  function unsupportedReason() {
    if (typeof Promise === "undefined" || typeof Uint8Array === "undefined") return true;
    if (typeof atob === "undefined" || typeof Blob === "undefined" || typeof URL === "undefined") return true;
    if (!window.PDFLib || !window.VTMGenerator || !window.VTMParser || !window.VTMFill) return true;
    // async/await is used throughout this file, so a browser that lacks it fails
    // to parse the script at all (init never runs). A runtime eval-based probe is
    // therefore redundant — and it would trip the page's CSP, which intentionally
    // omits 'unsafe-eval'. The library checks above already gate on a modern engine.
    return false;
  }

  // ---- init ----
  async function init() {
    if (unsupportedReason()) {
      var banner = $("#unsupported");
      if (banner) { banner.textContent = t("unsupportedMsg"); banner.classList.remove("hidden"); }
      return;
    }
    // The sheet PDF is no longer bundled (it's MrGone's fan work, not ours to
    // redistribute). If a build embeds one, use it; otherwise start sheet-less.
    var tb64 = window.VTM_TEMPLATE_B64 || "";
    builtinTemplate = (tb64.length > 1000 && tb64.indexOf("__") === -1) ? b64ToBytes(tb64) : null;
    templateBytes = builtinTemplate;
    if (!templateBytes) $("#templateStatus").textContent = t("noSheet");
    populateSelects();
    $("#version").textContent = "v" + VERSION;

    var saved = loadStore();
    if (saved) {
      lang = saved.lang || lang;
      if (saved.format) setFormat(saved.format);
      if (saved.clan) $("#clanSel").value = saved.clan;
      if (saved.gen) $("#genSel").value = saved.gen;
      if (saved.count) $("#countInp").value = saved.count;
      if (saved.seed) $("#seedInp").value = saved.seed;
    }

    $("#genBtn").onclick = doGenerate;
    $("#fillBtn").onclick = doFillFromPaste;
    $("#sampleBtn").onclick = function () { $("#input").value = window.VTM_SAMPLE || ""; };
    $("#clearBtn").onclick = function () {
      $("#input").value = "";
      state.results.forEach(dropUrl);
      state.results = [];
      renderCards();
      $("#warnings").classList.add("hidden");
      persist();
    };
    $("#fileInput").onchange = function (e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () { $("#input").value = reader.result; };
      reader.readAsText(file);
    };
    $("#downloadAll").onclick = downloadAllZip;
    $("#downloadPdf").onclick = downloadCombinedPdf;
    $("#printAll").onclick = printAll;
    $("#exportBtn").onclick = exportCoterie;
    $("#importFile").onchange = function (e) { if (e.target.files[0]) importCoterie(e.target.files[0]); e.target.value = ""; };
    $("#templateFile").onchange = function (e) { if (e.target.files[0]) useTemplate(e.target.files[0]); e.target.value = ""; };
    $("#seedReset").onclick = function () {
      $("#seedInp").value = Math.random().toString(36).slice(2, 8);
      persist();
    };

    document.querySelectorAll("#modeSeg button").forEach(function (b) {
      b.onclick = function () { setMode(b.dataset.mode); persist(); };
    });
    document.querySelectorAll("#formatSeg button").forEach(function (b) {
      b.onclick = function () {
        if (state.format === b.dataset.fmt) return;
        setFormat(b.dataset.fmt);
        persist();
        if (state.results.length) refillAll(); // re-fill SAME characters
      };
    });
    document.querySelectorAll(".langtoggle button").forEach(function (b) {
      b.onclick = function () { lang = b.dataset.lang; applyLang(); persist(); };
    });

    setMode((saved && saved.mode) || "generate");
    applyLang();

    // restore locked (saved) characters
    if (saved && saved.locked && saved.locked.length) {
      for (var i = 0; i < saved.locked.length; i++) {
        await framePause();
        var entry = await fillOne(saved.locked[i]);
        entry.locked = true;
        state.results.push(entry);
      }
      renderCards();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
