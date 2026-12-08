const TAPROOM_SPECIALS = [
  {
    enTitle: "Durotar Firewater",
    enDesc: "Warms the throat before pulling half the room by accident.",
    frTitle: "Eau-de-feu de Durotar",
    frDesc: "Réchauffe la gorge avant de pull toute la salle par accident."
  },
  {
    enTitle: "Cactus Apple Surprise",
    enDesc: "Crisp, refreshing, and guaranteed not to aggro patrolling mobs.",
    frTitle: "Surprise à la pomme de cactus",
    frDesc: "Frais et croquant, garanti sans aggro imprévue."
  },
  {
    enTitle: "Orgrimmar Stout",
    enDesc: "Dark, heavy, and brewed for long dungeon nights with friends.",
    frTitle: "Stout d'Orgrimmar",
    frDesc: "Brune et corsée, idéale pour les longues soirées en donjon."
  }
];

const PROFESSIONS = [
  { canonical: "Alchemy", en: "Alchemy", fr: "Alchimie" },
  { canonical: "Blacksmithing", en: "Blacksmithing", fr: "Forge" },
  { canonical: "Enchanting", en: "Enchanting", fr: "Enchantement" },
  { canonical: "Engineering", en: "Engineering", fr: "Ingénierie" },
  { canonical: "Herbalism", en: "Herbalism", fr: "Herboristerie" },
  { canonical: "Leatherworking", en: "Leatherworking", fr: "Travail du cuir" },
  { canonical: "Mining", en: "Mining", fr: "Minage" },
  { canonical: "Skinning", en: "Skinning", fr: "Dépeçage" },
  { canonical: "Tailoring", en: "Tailoring", fr: "Couture" }
];

const CLASS_DATA = [
  { canonical: "Warrior", en: "Warrior", fr: "Guerrier", color: "#C69B6D", icon: "./assets/class-warrior.png", code: "WA" },
  { canonical: "Paladin", en: "Paladin", fr: "Paladin", color: "#F48CBA", icon: "./assets/class-paladin.png", code: "PA" },
  { canonical: "Hunter", en: "Hunter", fr: "Chasseur", color: "#AAD372", icon: "./assets/class-hunter.png", code: "HU" },
  { canonical: "Rogue", en: "Rogue", fr: "Voleur", color: "#FFF468", icon: "./assets/class-rogue.png", code: "RO" },
  { canonical: "Priest", en: "Priest", fr: "Prêtre", color: "#F8FAFC", icon: "./assets/class-priest.png", code: "PR" },
  { canonical: "Shaman", en: "Shaman", fr: "Chaman", color: "#0070DD", icon: "./assets/class-shaman.png", code: "SH" },
  { canonical: "Mage", en: "Mage", fr: "Mage", color: "#3FC7EB", icon: "./assets/class-mage.png", code: "MA" },
  { canonical: "Warlock", en: "Warlock", fr: "Démoniste", color: "#8788EE", icon: "./assets/class-warlock.png", code: "WL" },
  { canonical: "Druid", en: "Druid", fr: "Druide", color: "#FF7C0A", icon: "./assets/class-druid.png", code: "DR" },
  { canonical: "Death Knight", en: "Death Knight", fr: "Chevalier de la mort", color: "#C41E3A", icon: "./assets/class-deathknight.png", code: "DK" }
];

const ROLE_TRANSLATIONS = [
  { canonical: "Tank", en: "Tank", fr: "Tank" },
  { canonical: "Healer", en: "Healer", fr: "Soigneur" },
  { canonical: "DPS", en: "DPS", fr: "DPS" }
];

const STATUS_MAP = {
  LFG: { i18nKey: "statusLfg", cssClass: "status-lfg" },
  Leveling: { i18nKey: "statusLeveling", cssClass: "status-leveling" },
  Crafting: { i18nKey: "statusCrafting", cssClass: "status-crafting" },
  Offline: { i18nKey: "statusOffline", cssClass: "status-offline" }
};

const ZONE_MAP_PINS = {
  "orgrimmar": { x: 25, y: 42 },
  "thunder bluff": { x: 22, y: 55 },
  "les pitons du tonnerre": { x: 22, y: 55 },
  "undercity": { x: 75, y: 27 },
  "fossoyeuse": { x: 75, y: 27 },
  "the barrens": { x: 25, y: 54 },
  "les tarides": { x: 25, y: 54 },
  "durotar": { x: 28, y: 46 },
  "stonetalon mountains": { x: 21, y: 46 },
  "les serres-rocheuses": { x: 21, y: 46 }
};

let characters = [];
let notices = [];
let events = [];
let rosterLoadFailed = false;
let noticeLoadFailed = false;
let eventLoadFailed = false;

function charKey(char) {
  return `${char.name || ""}::${char.player || ""}`;
}

function findProfessionEntry(profValue) {
  if (!profValue) return null;
  const raw = typeof profValue === "object" ? (profValue.en || profValue.fr || "") : String(profValue);
  const normalized = raw.trim().toLowerCase();
  return (
    PROFESSIONS.find(
      (p) =>
        p.canonical.toLowerCase() === normalized ||
        p.en.toLowerCase() === normalized ||
        p.fr.toLowerCase() === normalized
    ) || null
  );
}

function getCharacterProfessions(char) {
  const rawList = Array.isArray(char.professions)
    ? char.professions
    : typeof char.professions === "string"
      ? char.professions.split(",")
      : [];

  return rawList
    .map((item) => {
      const cleaned = String(item).trim();
      if (!cleaned) return null;
      const match = findProfessionEntry(cleaned);
      return {
        canonical: match ? match.canonical : cleaned,
        label: match ? match[currentLang] : cleaned
      };
    })
    .filter(Boolean);
}

function findClassEntry(classValue) {
  if (!classValue) return null;
  const raw = typeof classValue === "object" ? (classValue.en || classValue.fr || "") : String(classValue);
  const normalized = raw.trim().toLowerCase();
  return (
    CLASS_DATA.find(
      (entry) =>
        entry.canonical.toLowerCase() === normalized ||
        entry.en.toLowerCase() === normalized ||
        entry.fr.toLowerCase() === normalized
    ) || null
  );
}

function canonicalClass(classValue) {
  const entry = findClassEntry(classValue);
  return entry ? entry.canonical : String(classValue || "");
}

function translateClass(classValue) {
  if (!classValue) return "";
  if (typeof classValue === "object") return localizedText(classValue);
  const entry = findClassEntry(classValue);
  return entry ? entry[currentLang] : String(classValue);
}

function classColor(classValue) {
  const entry = findClassEntry(classValue);
  return entry ? entry.color : "#8c1616";
}

function renderClassIconHtml(classValue) {
  const entry = findClassEntry(classValue);
  const color = entry ? entry.color : "#e1c44d";
  const label = translateClass(classValue) || "Class";
  const code = entry ? entry.code : label.slice(0, 2).toUpperCase();
  const iconSrc = entry ? entry.icon : "";

  const fallbackHtml = `<span class="class-monogram" style="color: ${escapeHtml(color)}">${escapeHtml(code)}</span>`;
  if (!iconSrc) return fallbackHtml;

  return `
    <img
      src="${escapeHtml(iconSrc)}"
      alt="${escapeHtml(label)}"
      class="class-icon-img"
      onerror="this.replaceWith(Object.assign(document.createElement('span'), { className: 'class-monogram', style: 'color:${escapeHtml(color)}', textContent: '${escapeHtml(code)}' }))"
    />
  `;
}

function canonicalRole(roleValue) {
  if (!roleValue) return "";
  const normalized = String(roleValue).trim().toLowerCase();
  const match = ROLE_TRANSLATIONS.find(
    (entry) =>
      entry.canonical.toLowerCase() === normalized ||
      entry.en.toLowerCase() === normalized ||
      entry.fr.toLowerCase() === normalized
  );
  return match ? match.canonical : String(roleValue);
}

function translateRole(roleValue) {
  if (!roleValue) return "";
  if (typeof roleValue === "object") return localizedText(roleValue);
  const normalized = String(roleValue).trim().toLowerCase();
  const match = ROLE_TRANSLATIONS.find(
    (entry) =>
      entry.canonical.toLowerCase() === normalized ||
      entry.en.toLowerCase() === normalized ||
      entry.fr.toLowerCase() === normalized
  );
  return match ? match[currentLang] : String(roleValue);
}

function canonicalStatus(statusValue) {
  if (!statusValue) return "Leveling";
  const raw = typeof statusValue === "object" ? (statusValue.en || statusValue.fr || "") : String(statusValue);
  const normalized = raw.trim().toLowerCase();
  if (normalized === "lfg" || normalized === "looking for group" || normalized === "cherche groupe") {
    return "LFG";
  }
  if (normalized === "crafting" || normalized === "métiers" || normalized === "métiers / craft") {
    return "Crafting";
  }
  if (normalized === "offline" || normalized === "hors ligne") {
    return "Offline";
  }
  return "Leveling";
}

function translateStatus(statusValue) {
  if (typeof statusValue === "object" && statusValue !== null) {
    return localizedText(statusValue);
  }
  const key = canonicalStatus(statusValue);
  return t(STATUS_MAP[key].i18nKey);
}

async function loadCharacters() {
  try {
    const response = await fetch("./characters.json");
    if (!response.ok) throw new Error("Failed to load characters.json");
    characters = await response.json();
    rosterLoadFailed = false;
  } catch (err) {
    rosterLoadFailed = true;
    console.error(err);
  }
  renderPartyBuilder();
  renderWallOfFame();
  renderRoster();
  renderMapPins();
}

async function loadNotices() {
  try {
    const response = await fetch("./notices.json");
    if (!response.ok) throw new Error("Failed to load notices.json");
    notices = await response.json();
    noticeLoadFailed = false;
  } catch (err) {
    noticeLoadFailed = true;
    console.error(err);
  }
  renderNotices();
}

async function loadEvents() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) throw new Error("Failed to load events.json");
    events = await response.json();
    eventLoadFailed = false;
  } catch (err) {
    eventLoadFailed = true;
    console.error(err);
  }
  renderCalendar();
}
