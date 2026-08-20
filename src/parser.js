/*
 * parser.js — parse the random-generator .txt into structured characters.
 * Pure, dependency-free. Runs in the browser (global VTMParser) and in Node
 * (module.exports). Ported and hardened from the original Python parse_characters.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.VTMParser = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  // Fixed generator order for attributes.
  var ATTR_ORDER = [
    ["physical", ["strength", "dexterity", "stamina"]],
    ["social", ["charisma", "manipulation", "appearance"]],
    ["mental", ["perception", "intelligence", "wits"]],
  ];

  function get(block, re, def) {
    var m = block.match(re);
    return m ? m[1].trim() : def === undefined ? "" : def;
  }

  function triplet(block, label) {
    var re = new RegExp(
      label + "\\s*--->[^\\[]*\\[\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*\\]",
      "i"
    );
    var m = block.match(re);
    return m ? [+m[1], +m[2], +m[3]] : [0, 0, 0];
  }

  // Parse an ability line: "label---> Name1, Name2, ...: [v1, v2, ...]"
  // The trailing ":" is optional (the generator omits it on the skills line).
  function abilityLine(block, label) {
    var re = new RegExp(label + "\\s*--->([^\\[]*)\\[([^\\]]*)\\]", "i");
    var m = block.match(re);
    if (!m) return [];
    var names = m[1]
      .replace(/:\s*$/, "")
      .split(",")
      .map(function (s) { return s.trim(); })
      .filter(Boolean);
    var values = m[2]
      .split(",")
      .map(function (s) { return parseInt(s.trim(), 10); })
      .filter(function (n) { return !isNaN(n); });
    var out = [];
    var len = Math.max(names.length, values.length);
    for (var i = 0; i < len; i++) {
      out.push({ name: names[i] || "", value: values[i] || 0 });
    }
    return out;
  }

  function bracketInner(block, label) {
    var m = block.match(new RegExp(label + "\\s*--->\\s*\\[([^\\]]*)\\]", "i"));
    return m ? m[1] : "";
  }

  function parseDisciplines(block) {
    var inner = bracketInner(block, "Disciplines");
    if (!inner) return [];
    var ratings = (inner.match(/-?\d+/g) || []).map(Number);
    var names = (inner.match(/'([^']*)'/g) || []).map(function (s) {
      return s.slice(1, -1);
    });
    return names.map(function (n, i) {
      return { name: n, value: ratings[i] || 0 };
    });
  }

  function parseVirtues(block) {
    var inner = bracketInner(block, "Virtues");
    var nums = (inner.match(/-?\d+/g) || []).map(Number);
    return {
      conscience: nums[0] || 0,
      self_control: nums[1] || 0,
      courage: nums[2] || 0,
    };
  }

  function parseBlock(block) {
    var warnings = [];
    var name = get(block, /Name:\s*(.+)/i);
    var attrs = {};
    ATTR_ORDER.forEach(function (grp) {
      var vals = triplet(block, grp[0]);
      grp[1].forEach(function (k, i) { attrs[k] = vals[i]; });
    });

    var talents = abilityLine(block, "talents");
    var skills = abilityLine(block, "skills");
    var knowledges = abilityLine(block, "knowledges");
    if (talents.length && talents.length !== 9)
      warnings.push("expected 9 talents, got " + talents.length);
    if (skills.length && skills.length !== 10)
      warnings.push("expected 10 skills, got " + skills.length);
    if (knowledges.length && knowledges.length !== 10)
      warnings.push("expected 10 knowledges, got " + knowledges.length);

    var virtues = parseVirtues(block);
    var genRaw = get(block, /Generation:\s*([^\n\r]+)/i);
    var genNum = (genRaw.match(/\d+/) || [null])[0];

    var char = {
      name: name,
      gender: get(block, /Gender:\s*(.+)/i),
      concept: get(block, /Concept:\s*(.+)/i),
      nature: get(block, /Nature:\s*(.+)/i),
      demeanor: get(block, /Demeanor:\s*(.+)/i),
      sect: get(block, /Sect:\s*(.*)/i),
      clan: get(block, /Clan:[ \t]*([^\n\r]*)/i),
      generation: genRaw,
      generationNum: genNum ? +genNum : null,
      derangement: get(block, /Derangement:\s*(.*)/i),
      attrs: attrs,
      abilities: { talents: talents, skills: skills, knowledges: knowledges },
      disciplines: parseDisciplines(block),
      virtues: virtues,
      // Derived (V20 Humanity path). Generator supplies virtues, not these totals.
      willpower: virtues.courage,
      humanity: virtues.conscience + virtues.self_control,
      warnings: warnings,
    };
    if (!char.name) char.warnings.push("no Name found in block");
    return char;
  }

  function parseCharacters(txt) {
    var blocks = txt.split(/-{5,}Basic Info-{5,}\s*/);
    var chars = [];
    for (var i = 1; i < blocks.length; i++) {
      if (blocks[i].trim()) chars.push(parseBlock(blocks[i]));
    }
    return chars;
  }

  return { parseCharacters: parseCharacters };
});
