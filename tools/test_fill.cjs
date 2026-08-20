/*
 * test_fill.cjs — headless verification of the JS parse+fill pipeline (Node).
 * Usage: node tools/test_fill.cjs <txt> <template.pdf> <field-map.json> <outdir> [flatten]
 */
const fs = require("fs");
const path = require("path");
const PDFLib = require("../vendor/pdf-lib.min.js");
const { parseCharacters } = require("../src/parser.js");
const { fillSheet, outName } = require("../src/fill.js");

async function main() {
  const [txtPath, pdfPath, mapPath, outDir, flatten] = process.argv.slice(2);
  const txt = fs.readFileSync(txtPath, "utf8");
  const templateBytes = fs.readFileSync(pdfPath);
  const fieldMap = JSON.parse(fs.readFileSync(mapPath, "utf8"));
  fs.mkdirSync(outDir, { recursive: true });

  const chars = parseCharacters(txt);
  console.log("Parsed " + chars.length + " characters.\n");
  for (const char of chars) {
    const res = await fillSheet(PDFLib, char, templateBytes, fieldMap, {
      flatten: flatten === "flatten",
    });
    const file = path.join(outDir, outName(char));
    fs.writeFileSync(file, res.bytes);
    const t = char.abilities.talents.filter((x) => x.value).length;
    console.log(
      char.name.padEnd(20) +
        " clan=" + char.clan.padEnd(9) +
        " STR/DEX/STA=" + char.attrs.strength + char.attrs.dexterity + char.attrs.stamina +
        " disc=" + char.disciplines.map((d) => d.name + d.value).join(",") +
        " WP=" + char.willpower + " Hum=" + char.humanity
    );
    if (res.warnings.length) console.log("   warnings: " + res.warnings.join(" | "));
  }
  console.log("\nWrote filled PDFs to " + outDir);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
