/*
 * generator.js — in-browser VtM random character generator.
 * Faithful JS port of the Python generator (VTM_Functions.py / the per-clan
 * scripts). Returns the SAME object shape as parser.js, so fill.js is unchanged.
 * Runs in the browser (global VTMGenerator) and in Node (module.exports).
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory(require("./names.js"));
  else root.VTMGenerator = factory(root.VTMNames);
})(typeof self !== "undefined" ? self : this, function (NAMES) {
  "use strict";




  // Name pools live in names.js (1000+ per list, culturally diverse,
  // grouped into regions so first + last names usually match culturally).
  var FEMALE = NAMES.FEMALE, MALE = NAMES.MALE, LAST = NAMES.LAST;
  var REGIONS = NAMES.REGIONS;
  var REGION_KEYS = Object.keys(REGIONS);
  var MIX_CHANCE = 0.15; // cross-cultural names still happen, just not usually

  var CONCEPTS = ["Criminal","Drifter","Entertainer","Innocent","Intellectual","Investigator","Kid","Outsider","Politician","Reporter","Scenester","Socialite","Soldier","Worker"];

  var NATURES = ["Addict","Adherent","Adjudicator","Alpha","Anarchist","Architect","Artiste","Autocrat","Barbarian","Benefactor","Beta","Bon Vivant","Bravo","Capitalist","Caregiver","Caretaker","Celebrant","Chameleon","Child","Competitor","Conformist","Conniver","Coward","Creep Show","Critic","Crusader","Curmudgeon","Dabbler","Defender","Deviant","Devil's Advocate","Director","Enigma","Eye of the Storm","Explorer","Fanatic","Fatalist","Futurist","Gambler","Gallant","Guru","Heretic","Hunter","Idealist","Judge","Loner","Machine","Maniac","Martyr","Masochist","Masquerader","Meddler","Melancholic","Monster","Nihilist","Omega","Outsider","Paragon","Pedagogue","Penitent","Perfectionist","Quaestor","Rebel","Recognition Seeker","Reluctant Reborn","Rogue","Sadist","Scientist","Seer","Sociopath","Soldier","Survivor","Thrill-Seeker","Traditionalist","Trickster","Tycoon","Vigilante","Visionary","Wanderer"];

  var GENERATIONS = ["8th","9th","10th","11th","12th","13th","14th","15th"];

  var DERANGEMENTS = ["Bipolar Disorder","Bulimia","Fugue","Hysteria","Megalomania","DID","OCD","Paranoia","Sanguinary Animism","Schizophrenia"];

  // V20 core ability lists (10 / 10 / 10).
  var TALENT_NAMES = ["Alertness","Athletics","Awareness","Brawl","Empathy","Expression","Intimidation","Leadership","Streetwise","Subterfuge"];
  var SKILL_NAMES = ["Animal Ken","Crafts","Drive","Etiquette","Firearms","Larceny","Melee","Performance","Stealth","Survival"];
  var KNOWLEDGE_NAMES = ["Academics","Computer","Finance","Investigation","Law","Medicine","Occult","Politics","Science","Technology"];

  // One flavor specialty per ability (used when a rating hits 4+).
  var SPECIALTIES = {
    "Alertness": ["Ambushes","Noticing Tails","Crowds"], "Athletics": ["Parkour","Climbing","Sprinting"],
    "Awareness": ["Premonitions","Supernatural Dread","Auras"], "Brawl": ["Grappling","Dirty Fighting","Kindred"],
    "Empathy": ["Motives","Emotions","Lies"], "Expression": ["Poetry","Oratory","Social Media"],
    "Intimidation": ["Veiled Threats","Stare-downs","Interrogation"], "Leadership": ["Commands","Oratory","Coteries"],
    "Streetwise": ["Rumors","Fences","Gangs"], "Subterfuge": ["Seduction","Feigning Mortality","Long Cons"],
    "Animal Ken": ["Wolves","Rats","Attack Training"], "Crafts": ["Carpentry","Mechanics","Forgery"],
    "Drive": ["Pursuit","Evasion","Motorcycles"], "Etiquette": ["Elysium","High Society","Kindred Formality"],
    "Firearms": ["Pistols","Sniping","Gunsmithing"], "Larceny": ["Lockpicking","Pickpocketing","Security Systems"],
    "Melee": ["Blades","Stakes","Improvised Weapons"], "Performance": ["Singing","Dancing","Guitar"],
    "Stealth": ["Shadowing","Urban Camouflage","Silent Movement"], "Survival": ["Urban","Tracking","Hunting"],
    "Academics": ["History","Linguistics","Research"], "Computer": ["Hacking","Data Mining","Networks"],
    "Finance": ["Markets","Laundering","Appraisal"], "Investigation": ["Forensics","Shadowing","Search"],
    "Law": ["Criminal","Contracts","Kindred Traditions"], "Medicine": ["Anatomy","Trauma Care","Pharmaceuticals"],
    "Occult": ["Kindred Lore","Rituals","Noddist Lore"], "Politics": ["City","Camarilla","Bribery"],
    "Science": ["Chemistry","Biology","Physics"], "Technology": ["Security Systems","Surveillance","Electronics"],
  };

  // V20 blood pool / points-per-turn by generation.
  var BLOOD_BY_GEN = {
    8: { pool: 15, ppt: 3 }, 9: { pool: 14, ppt: 2 }, 10: { pool: 13, ppt: 1 },
    11: { pool: 12, ppt: 1 }, 12: { pool: 11, ppt: 1 }, 13: { pool: 10, ppt: 1 },
    14: { pool: 10, ppt: 1 }, 15: { pool: 10, ppt: 1 },
  };

  // Short clan/bloodline weaknesses (fit the sheet's one-line field).
  var WEAKNESSES = {
    "Assamite": "Addicted to Kindred vitae",
    "Brujah": "Prone to frenzy (+2 diff. to resist)",
    "Followers of Set": "Suffers doubly under sunlight and bright light",
    "Gangrel": "Gains an animal feature after each frenzy",
    "Giovanni": "Painful Kiss — feeding deals double damage",
    "Lasombra": "Casts no reflection",
    "Malkavian": "Incurable derangement",
    "Nosferatu": "Appearance 0 — horrific visage",
    "Ravnos": "Compelled to indulge a signature vice",
    "Toreador": "Easily entranced by beauty",
    "Tremere": "Partially blood bound to clan elders",
    "Tzimisce": "Must rest amid two handfuls of native soil",
    "Ventrue": "May feed only from a chosen class of vessel",
    "Ahrimanes": "Cannot create or suffer blood bonds",
    "Baali": "Holy symbols and True Faith burn doubly",
    "Blood Brothers": "Bound to the circle — individuality erodes",
    "Caitiff": "Clanless outcast — no innate disciplines",
    "Cappadocians": "Cadaverous pallor deepens with age",
    "Daughters of Cacophony": "Ceaseless inner music distracts",
    "Gangrel: City": "Gains a feral feature after each frenzy",
    "Gangrel: Country": "Gains an animal feature after each frenzy",
    "Gargoyles": "Susceptible to Dominate; monstrous visage",
    "Harbingers of Skulls": "Corpse visage — Appearance 0",
    "Kiasyd": "Pure iron sears like fire",
    "Lhiannan": "Bound to territory; visibly unnatural aura",
    "Nagaraja": "Must consume mortal flesh",
    "Panders": "Clanless outcast — no innate disciplines",
    "Salubri": "May feed only from willing vessels",
    "Salubri antitribu": "Third eye weeps vitae when powers wake",
    "Samedi": "Rotting corpse body — horrific appearance",
    "True Brujah": "Utterly passionless",
  };

  // V20 backgrounds the generator may roll (Generation excluded — it is fixed
  // separately; Alternate Identity omitted for simplicity).
  var BACKGROUND_NAMES = ["Allies","Contacts","Domain","Fame","Herd","Influence","Mentor","Resources","Retainers","Status"];

  // Small curated merit/flaw tables (name, point cost).
  var MERITS = [["Common Sense",1],["Ambidextrous",1],["Eat Food",1],["Time Sense",1],["Natural Leader",1],
    ["Light Sleeper",2],["Code of Honor",2],["Calm Heart",3],["Iron Will",3],["Lucky",3]];
  var FLAWS = [["Nightmares",1],["Deep Sleeper",1],["Dark Secret",1],["Prey Exclusion",1],["Illiterate",1],
    ["Bad Sight",2],["Low Self-Esteem",2],["Territorial",2],["Addiction",3],["Hunted",4]];

  // The 13 core clans.
  var CLAN_LIST = ["Assamite","Brujah","Followers of Set","Gangrel","Giovanni","Lasombra","Malkavian","Nosferatu","Ravnos","Toreador","Tremere","Tzimisce","Ventrue"];
  // V20 bloodlines (core + Companion + Lore of the Bloodlines).
  var BLOODLINE_LIST = ["Ahrimanes","Baali","Blood Brothers","Caitiff","Cappadocians","Daughters of Cacophony","Gangrel: City","Gangrel: Country","Gargoyles","Harbingers of Skulls","Kiasyd","Lhiannan","Nagaraja","Panders","Salubri","Salubri antitribu","Samedi","True Brujah"];
  var ALL_LINEAGES = CLAN_LIST.concat(BLOODLINE_LIST);
  var CLAN_ORDER = CLAN_LIST; // backward-compat alias

  // Common disciplines a Caitiff / Pander rolls from (they have no clan set).
  var DISCIPLINE_POOL = ["Animalism","Auspex","Celerity","Dominate","Fortitude","Obfuscate","Potence","Presence","Protean"];

  var CLANS = {
    // --- Clans ---
    "Assamite": { sect: "Independent", disciplines: ["Celerity","Obfuscate","Quietus"] },
    "Brujah": { sect: "Camarilla", disciplines: ["Celerity","Potence","Presence"] },
    "Followers of Set": { sect: "Independent", disciplines: ["Obfuscate","Presence","Serpentis"] },
    "Gangrel": { sect: "Camarilla", disciplines: ["Animalism","Fortitude","Protean"] },
    "Giovanni": { sect: "Independent", disciplines: ["Dominate","Necromancy","Potence"] },
    "Lasombra": { sect: "Sabbat", disciplines: ["Dominate","Obtenebration","Potence"] },
    "Malkavian": { sect: "Camarilla", disciplines: ["Auspex","Dementation","Obfuscate"], derangement: true },
    "Nosferatu": { sect: "Camarilla", disciplines: ["Animalism","Obfuscate","Potence"] },
    "Ravnos": { sect: "Independent", disciplines: ["Animalism","Chimerstry","Fortitude"] },
    "Toreador": { sect: "Camarilla", disciplines: ["Auspex","Celerity","Presence"] },
    "Tremere": { sect: "Camarilla", disciplines: ["Auspex","Dominate","Thaumaturgy"] },
    "Tzimisce": { sect: "Sabbat", disciplines: ["Animalism","Auspex","Vicissitude"] },
    "Ventrue": { sect: "Camarilla", disciplines: ["Dominate","Fortitude","Presence"] },
    // --- Bloodlines ---
    "Ahrimanes": { sect: "Independent", disciplines: ["Animalism","Presence","Spiritus"] },
    "Baali": { sect: "Independent", disciplines: ["Daimoinon","Obfuscate","Presence"] },
    "Blood Brothers": { sect: "Sabbat", disciplines: ["Fortitude","Potence","Sanguinus"] },
    "Caitiff": { sect: "Independent", caitiff: true },
    "Cappadocians": { sect: "Independent", disciplines: ["Auspex","Fortitude","Necromancy"] },
    "Daughters of Cacophony": { sect: "Independent", disciplines: ["Fortitude","Melpominee","Presence"] },
    "Gangrel: City": { sect: "Sabbat", disciplines: ["Celerity","Obfuscate","Protean"] },
    "Gangrel: Country": { sect: "Sabbat", disciplines: ["Animalism","Fortitude","Protean"] },
    "Gargoyles": { sect: "Independent", disciplines: ["Fortitude","Potence","Visceratika"] },
    "Harbingers of Skulls": { sect: "Sabbat", disciplines: ["Auspex","Fortitude","Necromancy"] },
    "Kiasyd": { sect: "Independent", disciplines: ["Mytherceria","Dominate","Obtenebration"] },
    "Lhiannan": { sect: "Independent", disciplines: ["Animalism","Ogham","Presence"] },
    "Nagaraja": { sect: "Independent", disciplines: ["Auspex","Dominate","Necromancy"] },
    "Panders": { sect: "Sabbat", caitiff: true },
    "Salubri": { sect: "Independent", disciplines: ["Auspex","Fortitude","Obeah"] },
    "Salubri antitribu": { sect: "Sabbat", disciplines: ["Auspex","Fortitude","Valeren"] },
    "Samedi": { sect: "Independent", disciplines: ["Fortitude","Obfuscate","Thanatosis"] },
    "True Brujah": { sect: "Independent", disciplines: ["Potence","Presence","Temporis"] },
  };

  // ---- RNG (Math.random by default; seedable for reproducible coteries) ----
  var rng = Math.random;
  function xmur3(str) { // string -> 32-bit hash (seed)
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function setSeed(seed) {
    rng = (seed === undefined || seed === null || seed === "") ? Math.random : mulberry32(xmur3(String(seed)));
  }

  function randInt(min, max) {
    return Math.floor(rng() * (max - min + 1)) + min;
  }
  function choice(arr) {
    return arr[randInt(0, arr.length - 1)];
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = randInt(0, i);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  // Spend `points` across `arr`, +1 to a random slot whose value is <= guard.
  function distribute(arr, points, guard) {
    var safety = 0;
    while (points > 0 && safety < 1000000) {
      var i = randInt(0, arr.length - 1);
      if (arr[i] <= guard) { arr[i]++; points--; }
      safety++;
    }
    return arr;
  }

  // Pick from a list, avoiding entries already used in this batch (retries a
  // few times, then accepts a repeat — with 1000+ name pools that is rare).
  function pickUnique(list, used) {
    var n = choice(list);
    if (!used) return n;
    for (var tries = 0; tries < 80 && used[n]; tries++) n = choice(list);
    used[n] = true;
    return n;
  }

  // Pick a culture region, weighted by its first-name pool size so common
  // pools stay common and small ones stay occasional.
  function pickRegion(genderKey) {
    var total = 0, i;
    for (i = 0; i < REGION_KEYS.length; i++) total += REGIONS[REGION_KEYS[i]][genderKey].length;
    var roll = rng() * total;
    for (i = 0; i < REGION_KEYS.length; i++) {
      roll -= REGIONS[REGION_KEYS[i]][genderKey].length;
      if (roll <= 0) return REGIONS[REGION_KEYS[i]];
    }
    return REGIONS[REGION_KEYS[0]];
  }

  // Usually pair first + last name from the same culture region; sometimes
  // (MIX_CHANCE) deliberately mix across the whole melting pot.
  function pickFullName(gender, opts) {
    var genderKey = gender === "Female" ? "f" : "m";
    var first, last;
    if (rng() < MIX_CHANCE) {
      first = pickUnique(gender === "Female" ? FEMALE : MALE, opts && opts.usedFirst);
      last = pickUnique(LAST, opts && opts.usedLast);
    } else {
      var region = pickRegion(genderKey);
      first = pickUnique(region[genderKey], opts && opts.usedFirst);
      last = pickUnique(region.l, opts && opts.usedLast);
    }
    return first + " " + last;
  }

  // opts (optional): { usedFirst: {}, usedLast: {} } — shared across a batch
  // so no two characters repeat a first or last name.
  function generateCharacter(clanKey, genChoice, opts) {
    // Clan / bloodline (with the various "Random …" pseudo-values)
    if (!clanKey || clanKey === "Random" || clanKey === "RandomClan") clanKey = choice(CLAN_LIST);
    else if (clanKey === "RandomBloodline") clanKey = choice(BLOODLINE_LIST);
    else if (clanKey === "RandomAny") clanKey = choice(ALL_LINEAGES);
    var clanData = CLANS[clanKey];
    // Caitiff/Panders have no clan disciplines — roll three at random.
    var discNames = clanData.caitiff ? shuffle(DISCIPLINE_POOL).slice(0, 3) : clanData.disciplines;

    // Identity
    var gender = choice(["Male", "Female"]);
    var name = pickFullName(gender, opts);

    // Generation
    var generation;
    if (genChoice && genChoice !== "Random") {
      generation = /th$/.test(String(genChoice)) ? String(genChoice) : String(genChoice) + "th";
    } else {
      generation = choice(GENERATIONS);
    }

    // Attributes (start 1, priorities 7/5/3, cap 5 -> guard 4)
    var phys = [1, 1, 1], soc = [1, 1, 1], ment = [1, 1, 1];
    var groupPick = shuffle([phys, soc, ment]);
    distribute(groupPick[0], 7, 4);
    distribute(groupPick[1], 5, 4);
    distribute(groupPick[2], 3, 4);

    // Abilities (start 0, priorities 13/9/5, creation cap 4 -> guard 3)
    var talents = new Array(TALENT_NAMES.length).fill(0);
    var skills = new Array(SKILL_NAMES.length).fill(0);
    var knowledges = new Array(KNOWLEDGE_NAMES.length).fill(0);
    var abilPick = shuffle([talents, skills, knowledges]);
    distribute(abilPick[0], 13, 3);
    distribute(abilPick[1], 9, 3);
    distribute(abilPick[2], 5, 3);

    // Virtues (start 1, 7 points, V20 cap 5 -> guard 4)
    var virt = [1, 1, 1]; // conscience, self_control, courage
    distribute(virt, 7, 4);

    // Disciplines (start 0, 9 points, creation cap 4 -> guard 3)
    var discVals = [0, 0, 0];
    distribute(discVals, 9, 3);

    // Backgrounds: 5 dots among 2-3 rolled backgrounds (cap 5)
    var bgNames = shuffle(BACKGROUND_NAMES).slice(0, randInt(2, 3));
    var bgVals = new Array(bgNames.length).fill(0);
    distribute(bgVals, 5, 4);

    var derangement = clanData.derangement ? choice(DERANGEMENTS) : "None";
    var virtues = { conscience: virt[0], self_control: virt[1], courage: virt[2] };
    var willpower = virtues.courage;                          // V20: base Willpower = Courage
    var humanity = virtues.conscience + virtues.self_control; // V20: base Humanity = Con + SC

    // ---- Merits & Flaws + 15 freebie points (V20 costs) ----
    var pool = 15;
    var flaws = [], flawPoints = 0;
    var nFlaws = [0, 0, 0, 0, 1, 1, 1, 2, 2][randInt(0, 8)];
    shuffle(FLAWS).slice(0, nFlaws).forEach(function (f) {
      if (flawPoints + f[1] <= 7) { flaws.push({ name: f[0], cost: f[1] }); flawPoints += f[1]; }
    });
    pool += flawPoints;
    var merits = [], meritCost = 0;
    var nMerits = [0, 0, 0, 1, 1, 1, 1, 2, 2][randInt(0, 8)];
    shuffle(MERITS).slice(0, nMerits).forEach(function (m) {
      if (m[1] <= pool) { merits.push({ name: m[0], cost: m[1] }); meritCost += m[1]; pool -= m[1]; }
    });

    // Spend the rest (freebies never lower anything). Costs: attribute 5,
    // ability 2, discipline 7, background 1, Willpower 1, Humanity 2.
    var attrGroupsAll = [phys, soc, ment];
    var abilGroupsAll = [talents, skills, knowledges];
    var spent = { attributes: 0, abilities: 0, disciplines: 0, backgrounds: 0, willpower: 0, humanity: 0 };
    var guard = 0;
    while (pool > 0 && guard++ < 300) {
      var opts = [];
      function addOpt(kind, cost, weight, ok) { if (ok && cost <= pool) for (var w = 0; w < weight; w++) opts.push(kind); }
      addOpt("abil", 2, 4, abilGroupsAll.some(function (g) { return g.some(function (v) { return v < 5; }); }));
      addOpt("back", 1, 3, bgVals.some(function (v) { return v < 5; }));
      addOpt("will", 1, 2, willpower < 10);
      addOpt("attr", 5, 2, attrGroupsAll.some(function (g) { return g.some(function (v) { return v < 5; }); }));
      addOpt("hum", 2, 1, humanity < 10);
      addOpt("disc", 7, 1, discVals.some(function (v) { return v < 5; }));
      if (!opts.length) break;
      var kind = choice(opts);
      if (kind === "abil") {
        var g1 = choice(abilGroupsAll.filter(function (g) { return g.some(function (v) { return v < 5; }); }));
        var idxs = []; g1.forEach(function (v, i) { if (v < 5) idxs.push(i); });
        g1[choice(idxs)]++; pool -= 2; spent.abilities++;
      } else if (kind === "back") {
        var bi = []; bgVals.forEach(function (v, i) { if (v < 5) bi.push(i); });
        bgVals[choice(bi)]++; pool -= 1; spent.backgrounds++;
      } else if (kind === "will") { willpower++; pool -= 1; spent.willpower++; }
      else if (kind === "attr") {
        var g2 = choice(attrGroupsAll.filter(function (g) { return g.some(function (v) { return v < 5; }); }));
        var ai = []; g2.forEach(function (v, i) { if (v < 5) ai.push(i); });
        g2[choice(ai)]++; pool -= 5; spent.attributes++;
      } else if (kind === "hum") { humanity++; pool -= 2; spent.humanity++; }
      else if (kind === "disc") {
        var di = []; discVals.forEach(function (v, i) { if (v < 5) di.push(i); });
        discVals[choice(di)]++; pool -= 7; spent.disciplines++;
      }
    }

    // Specialties for abilities at 4+ (write-in lines carry "Name (Specialty)").
    function pairAbil(names, vals) {
      return names.map(function (n, i) {
        var o = { name: n, value: vals[i] || 0 };
        if (o.value >= 4) o.spec = choice(SPECIALTIES[n] || ["Focused"]);
        return o;
      });
    }
    function pair(names, vals) {
      return names.map(function (n, i) { return { name: n, value: vals[i] || 0 }; });
    }

    var genNum = parseInt(generation, 10) || 13;
    var blood = BLOOD_BY_GEN[genNum] || BLOOD_BY_GEN[13];

    return {
      name: name,
      gender: gender,
      concept: choice(CONCEPTS),
      nature: choice(NATURES),
      demeanor: choice(NATURES),
      sect: clanData.sect,
      clan: clanKey,
      generation: generation,
      generationNum: genNum,
      derangement: derangement,
      weakness: WEAKNESSES[clanKey] || "",
      path: "Humanity",
      bloodPool: blood.pool,
      ppt: blood.ppt,
      attrs: {
        strength: phys[0], dexterity: phys[1], stamina: phys[2],
        charisma: soc[0], manipulation: soc[1], appearance: soc[2],
        perception: ment[0], intelligence: ment[1], wits: ment[2],
      },
      abilities: {
        talents: pairAbil(TALENT_NAMES, talents),
        skills: pairAbil(SKILL_NAMES, skills),
        knowledges: pairAbil(KNOWLEDGE_NAMES, knowledges),
      },
      disciplines: pair(discNames, discVals),
      backgrounds: bgNames.map(function (n, i) { return { name: n, value: bgVals[i] }; })
        .filter(function (b) { return b.value > 0; }),
      merits: merits,
      flaws: flaws,
      virtues: virtues,
      willpower: willpower,
      humanity: humanity,
      freebies: { flawPoints: flawPoints, meritCost: meritCost, spent: spent, unspent: pool },
      warnings: [],
    };
  }

  function generateMany(clanKey, genChoice, n, seed) {
    setSeed(seed); // undefined/empty -> Math.random
    var opts = { usedFirst: {}, usedLast: {} }; // batch-unique names
    var out = [];
    for (var i = 0; i < (n || 1); i++) out.push(generateCharacter(clanKey, genChoice, opts));
    setSeed(); // restore default RNG
    return out;
  }

  // Optional: render a character back to the legacy .txt format.
  function characterToText(c) {
    var a = c.attrs;
    function vals(list) { return "[" + list.map(function (x) { return x.value; }).join(", ") + "]"; }
    var disc = "[" + c.disciplines.map(function (d) { return d.value; }).join(", ") +
      ", " + c.disciplines.map(function (d) { return "'" + d.name + "'"; }).join(", ") + "]";
    var virt = "[" + [c.virtues.conscience, c.virtues.self_control, c.virtues.courage].join(", ") +
      ", 'Conscience/Conviction', 'Self_control/Instinct', 'Courage']";
    return [
      "------------------------------------------",
      "---------Basic Info---------",
      "Name: " + c.name,
      "Gender: " + c.gender,
      "Concept: " + c.concept,
      "Nature: " + c.nature,
      "Demeanor: " + c.demeanor,
      "Sect: " + c.sect,
      "Clan: " + c.clan,
      "Generation: " + c.generation,
      "Derangement: " + c.derangement,
      "---------Attributes---------",
      "physical---> str, dex, stam: [" + [a.strength, a.dexterity, a.stamina].join(", ") + "]",
      "social---> cha, man, app: [" + [a.charisma, a.manipulation, a.appearance].join(", ") + "]",
      "mental---> per, int, wits: [" + [a.perception, a.intelligence, a.wits].join(", ") + "]",
      "---------Abilities---------",
      "talents---> Alertness, Athletics, Brawl, Empathy, Expression, Intimidation, Leadership, Streetwise, Subterfuge: " + vals(c.abilities.talents),
      "skills---> Animal Ken, Crafts, Drive, Etiquette, Firearms, Melee, Performance, Security, Stealth, Survival " + vals(c.abilities.skills),
      "knowledges---> Academics, Computer, Finance, Investigation, Law, Linguistics, Medicine, Occult, Politics, Science: " + vals(c.abilities.knowledges),
      "---------Disciplines---------",
      "Disciplines--->  " + disc,
      "---------Virtues---------",
      "Virtues--->  " + virt,
      "------------------------------------------",
    ].join("\n");
  }

  return {
    generateCharacter: generateCharacter,
    generateMany: generateMany,
    characterToText: characterToText,
    setSeed: setSeed,
    CLAN_LIST: CLAN_LIST,
    BLOODLINE_LIST: BLOODLINE_LIST,
    ALL_LINEAGES: ALL_LINEAGES,
    CLAN_ORDER: CLAN_ORDER,
    GENERATIONS: GENERATIONS,
    WEAKNESSES: WEAKNESSES,
    BLOOD_BY_GEN: BLOOD_BY_GEN,
  };
});
