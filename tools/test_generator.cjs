/*
 * test_generator.cjs — headless checks for the JS generator (Node).
 * Verifies V20 creation math (base pools + freebie-budget accounting), caps,
 * clan mappings, weaknesses/blood pool, seed reproducibility, and that every
 * lineage fills the PDF with no warnings.
 * Usage: node tools/test_generator.cjs
 */
const fs = require("fs");
const path = require("path");
const PDFLib = require("../vendor/pdf-lib.min.js");
const { generateCharacter, generateMany, CLAN_LIST, BLOODLINE_LIST, ALL_LINEAGES, WEAKNESSES, BLOOD_BY_GEN } = require("../src/generator.js");
const { fillSheet } = require("../src/fill.js");

const ROOT = path.join(__dirname, "..");
let failures = 0;
function check(cond, msg) { if (!cond) { failures++; console.log("  FAIL:", msg); } }

function sum(o) { return Object.values(o).reduce((a, b) => a + b, 0); }
function abilSum(list) { return list.reduce((a, x) => a + x.value, 0); }

// 1) Creation-math checks over many rolls (V20: base pools + 15 freebies,
//    flaws add up to +7, merits spend from the pool).
const N = 2000;
for (let i = 0; i < N; i++) {
  const c = generateCharacter("Random");
  const attrSum = sum(c.attrs);
  const abSum = abilSum(c.abilities.talents) + abilSum(c.abilities.skills) + abilSum(c.abilities.knowledges);
  const discSum = c.disciplines.reduce((a, d) => a + d.value, 0);
  const bgSum = (c.backgrounds || []).reduce((a, b) => a + b.value, 0);
  const vt = c.virtues.conscience + c.virtues.self_control + c.virtues.courage;

  // caps
  Object.values(c.attrs).forEach((v) => check(v >= 1 && v <= 5, `attr ${v} out of 1..5`));
  [].concat(c.abilities.talents, c.abilities.skills, c.abilities.knowledges)
    .forEach((x) => check(x.value >= 0 && x.value <= 5, `ability ${x.value} out of 0..5`));
  c.disciplines.forEach((d) => check(d.value >= 0 && d.value <= 5, `disc ${d.value} out of 0..5`));
  (c.backgrounds || []).forEach((b) => check(b.value >= 1 && b.value <= 5, `bg ${b.value} out of 1..5`));
  check(vt === 10, `virtue total ${vt} !== 10`);
  [c.virtues.conscience, c.virtues.self_control, c.virtues.courage]
    .forEach((v) => check(v >= 1 && v <= 5, `virtue ${v} out of 1..5`));
  check(c.willpower >= c.virtues.courage && c.willpower <= 10, "willpower out of range");
  check(c.humanity >= c.virtues.conscience + c.virtues.self_control && c.humanity <= 10, "humanity out of range");
  check(c.disciplines.length === 3, "not 3 disciplines");

  // V20 abilities: 10 talents / 10 skills / 10 knowledges
  check(c.abilities.talents.length === 10, "talents !== 10");
  check(c.abilities.skills.length === 10, "skills !== 10");
  check(c.abilities.knowledges.length === 10, "knowledges !== 10");

  // exact freebie-budget accounting:
  // 5*extraAttr + 2*extraAbil + 7*extraDisc + 1*extraBack + 1*extraWill
  //   + 2*extraHum + meritCost + unspent === 15 + flawPoints
  const f = c.freebies;
  const spentTotal =
    5 * (attrSum - 24) + 2 * (abSum - 27) + 7 * (discSum - 9) + 1 * (bgSum - 5) +
    1 * (c.willpower - c.virtues.courage) +
    2 * (c.humanity - (c.virtues.conscience + c.virtues.self_control)) +
    f.meritCost + f.unspent;
  check(spentTotal === 15 + f.flawPoints,
    `budget mismatch: spent ${spentTotal} !== ${15 + f.flawPoints}`);
  check(f.flawPoints <= 7, "flaw points > 7");

  // specialties only at 4+
  [].concat(c.abilities.talents, c.abilities.skills, c.abilities.knowledges).forEach((x) => {
    if (x.spec) check(x.value >= 4, `spec on ability rated ${x.value}`);
  });

  // weakness / path / blood pool
  check(typeof c.weakness === "string" && c.weakness.length > 0, "missing weakness");
  check(c.path === "Humanity", "missing path");
  const blood = BLOOD_BY_GEN[c.generationNum] || BLOOD_BY_GEN[13];
  check(c.bloodPool === blood.pool && c.ppt === blood.ppt, "blood pool/ppt mismatch");
}
console.log(`Rule checks over ${N} rolls done.`);

// 2) Clan mappings + counts
const expect = {
  Assamite: ["Independent", ["Celerity", "Obfuscate", "Quietus"]],
  Malkavian: ["Camarilla", ["Auspex", "Dementation", "Obfuscate"]],
  Tzimisce: ["Sabbat", ["Animalism", "Auspex", "Vicissitude"]],
};
ALL_LINEAGES.forEach((clan) => {
  const c = generateCharacter(clan);
  check(c.clan === clan, `clan ${c.clan} !== ${clan}`);
  const dnames = c.disciplines.map((d) => d.name);
  check(new Set(dnames).size === 3, `${clan} has duplicate disciplines: ${dnames}`);
  check(typeof c.sect === "string" && c.sect.length > 0, `${clan} missing sect`);
  check(WEAKNESSES[clan] === c.weakness, `${clan} weakness mismatch`);
  if (expect[clan]) {
    check(c.sect === expect[clan][0], `${clan} sect ${c.sect}`);
    check(JSON.stringify(dnames) === JSON.stringify(expect[clan][1]), `${clan} disciplines`);
  }
});
check(ALL_LINEAGES.length === 31, `expected 31 lineages, got ${ALL_LINEAGES.length}`);
for (let i = 0; i < 50; i++) {
  check(generateCharacter("Malkavian").derangement !== "None", "Malkavian derangement None");
  check(new Set(generateCharacter("Caitiff").disciplines.map((d) => d.name)).size === 3, "Caitiff dup disciplines");
}
console.log("Clan mapping checks done.");

// 3) Seed reproducibility
const a = generateMany("RandomAny", "Random", 5, "test-seed");
const b = generateMany("RandomAny", "Random", 5, "test-seed");
check(JSON.stringify(a) === JSON.stringify(b), "same seed did not reproduce the same coterie");
const cDiff = generateMany("RandomAny", "Random", 5, "other-seed");
check(JSON.stringify(a) !== JSON.stringify(cDiff), "different seeds produced identical output");
console.log("Seed reproducibility checks done.");

// 3b) Name pools ≥1000 each; no repeated first/last name inside a batch
const NAMES = require("../src/names.js");
check(NAMES.FEMALE.length >= 1000, `female pool ${NAMES.FEMALE.length} < 1000`);
check(NAMES.MALE.length >= 1000, `male pool ${NAMES.MALE.length} < 1000`);
check(NAMES.LAST.length >= 1000, `last-name pool ${NAMES.LAST.length} < 1000`);
for (let round = 0; round < 20; round++) {
  const batch = generateMany("Random", "Random", 20, "dup-" + round);
  const firsts = batch.map((c) => c.name.split(" ")[0]);
  const lasts = batch.map((c) => c.name.split(" ").slice(1).join(" "));
  check(new Set(firsts).size === 20, `batch ${round} repeated a first name`);
  check(new Set(lasts).size === 20, `batch ${round} repeated a last name`);
}
console.log("Name pool + batch-uniqueness checks done.");

// 3c) Cultural coherence: most full names pair first+last from one region
{
  const regions = Object.values(NAMES.REGIONS).map((r) => ({
    f: new Set(r.f), m: new Set(r.m), l: new Set(r.l),
  }));
  let coherent = 0, totalN = 600;
  for (let i = 0; i < totalN; i++) {
    const c = generateCharacter("Random");
    const parts = c.name.split(" ");
    const first = parts[0], lastN = parts.slice(1).join(" ");
    const fKey = c.gender === "Female" ? "f" : "m";
    if (regions.some((r) => r[fKey].has(first) && r.l.has(lastN))) coherent++;
  }
  const ratio = coherent / totalN;
  check(ratio >= 0.72, `only ${(ratio * 100).toFixed(0)}% of names culturally coherent (expected >=72%)`);
  check(ratio <= 0.98, `names too uniform (${(ratio * 100).toFixed(0)}%) — cross-cultural mixing missing`);
  console.log(`Name coherence: ${(ratio * 100).toFixed(0)}% same-region pairs.`);
}

// 4) Every lineage fills the sheet with no warnings (incl. new fields).
// The sheet is MrGone's fan work and is not part of this repo; the fill
// checks run only when a local copy is present (personal setups, test:fill).
(async function () {
  const tplPath = path.join(ROOT, "VampireRev1-Page_BlankSkills_Editable.pdf");
  if (fs.existsSync(tplPath)) {
    const templateBytes = fs.readFileSync(tplPath);
    const fieldMap = JSON.parse(fs.readFileSync(path.join(ROOT, "src/field-map.json"), "utf8"));
    const chars = ALL_LINEAGES.map((l) => generateCharacter(l, "Random"));
    for (const c of chars) {
      const res = await fillSheet(PDFLib, c, templateBytes, fieldMap, {});
      check(res.warnings.length === 0, `${c.clan} fill warnings: ${res.warnings.join("|")}`);
      check(res.bytes.length > 1000, "output too small");
    }
    console.log("Fill checks done (one of every lineage: " + chars.length + ").");
  } else {
    console.log("Fill checks skipped (no local sheet PDF — see README).");
  }
  console.log(failures === 0 ? "\nALL GENERATOR TESTS PASSED" : `\n${failures} FAILURES`);
  process.exit(failures === 0 ? 0 : 1);
})();
