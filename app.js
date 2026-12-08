const rosterGrid = document.getElementById("rosterGrid");
const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const classFilter = document.getElementById("classFilter");
const professionFilter = document.getElementById("professionFilter");
const sortSelect = document.getElementById("sortSelect");
const viewGridBtn = document.getElementById("viewGridBtn");
const viewGroupBtn = document.getElementById("viewGroupBtn");
const emptyState = document.getElementById("emptyState");

const specialTitle = document.getElementById("specialTitle");
const specialDesc = document.getElementById("specialDesc");
const nextSpecialBtn = document.getElementById("nextSpecialBtn");

const partySlotsEl = document.getElementById("partySlots");
const partyStatusEl = document.getElementById("partyStatus");
const clearPartyBtn = document.getElementById("clearPartyBtn");

const noticeList = document.getElementById("noticeList");
const noticeEmpty = document.getElementById("noticeEmpty");

const langEnBtn = document.getElementById("langEn");
const langFrBtn = document.getElementById("langFr");

const charGeneratorForm = document.getElementById("charGeneratorForm");
const genPlayer = document.getElementById("genPlayer");
const genName = document.getElementById("genName");
const genClass = document.getElementById("genClass");
const genSpec = document.getElementById("genSpec");
const genLevel = document.getElementById("genLevel");
const genRole = document.getElementById("genRole");
const genStatus = document.getElementById("genStatus");
const genProfessions = document.getElementById("genProfessions");
const genNotesEn = document.getElementById("genNotesEn");
const genNotesFr = document.getElementById("genNotesFr");
const jsonOutput = document.getElementById("jsonOutput");
const copyJsonBtn = document.getElementById("copyJsonBtn");
const copyStatus = document.getElementById("copyStatus");

const noticeGeneratorForm = document.getElementById("noticeGeneratorForm");
const genNoticeAuthor = document.getElementById("genNoticeAuthor");
const genNoticeTagEn = document.getElementById("genNoticeTagEn");
const genNoticeTagFr = document.getElementById("genNoticeTagFr");
const genNoticePostedEn = document.getElementById("genNoticePostedEn");
const genNoticePostedFr = document.getElementById("genNoticePostedFr");
const genNoticeMessageEn = document.getElementById("genNoticeMessageEn");
const genNoticeMessageFr = document.getElementById("genNoticeMessageFr");
const noticeJsonOutput = document.getElementById("noticeJsonOutput");
const copyNoticeJsonBtn = document.getElementById("copyNoticeJsonBtn");
const copyNoticeStatus = document.getElementById("copyNoticeStatus");

const I18N = {
  en: {
    pageTitle: "The Horde Hearth — Roster",
    flagAlt: "Horde Flag",
    eyebrow: "WoW Forever · Friends' Taproom",
    title: "The Horde Hearth",
    subtitle: "Pull up a chair, browse the roster, and see who is ready for a run.",
    searchPlaceholder: "Search character, friend, class, spec, profession, or notes...",
    searchAria: "Search characters",
    roleAria: "Filter by role",
    classFilterAria: "Filter by class",
    professionFilterAria: "Filter by profession",
    sortAria: "Sort characters",
    viewSwitchAria: "Roster layout",
    specialsAria: "Taproom specials",
    roleAll: "All Roles",
    roleTank: "Tank",
    roleHealer: "Healer",
    roleDps: "DPS",
    classAll: "All Classes",
    profAll: "All Professions",
    profAlchemy: "Alchemy",
    profBlacksmithing: "Blacksmithing",
    profEnchanting: "Enchanting",
    profEngineering: "Engineering",
    profHerbalism: "Herbalism",
    profLeatherworking: "Leatherworking",
    profMining: "Mining",
    profSkinning: "Skinning",
    profTailoring: "Tailoring",
    sortLevelDesc: "Level: High to Low",
    sortNameAsc: "Name: A–Z",
    sortPlayerAsc: "Friend: A–Z",
    viewGrid: "All",
    viewByFriend: "By Friend",
    statusLfg: "Looking for Group",
    statusLeveling: "Leveling",
    statusCrafting: "Crafting",
    statusOffline: "Offline",
    specialsBadge: "Taproom Special",
    nextSpecialBtn: "Next Round",
    partyEyebrow: "Dungeon Table",
    partyTitle: "5-Man Party Builder",
    clearPartyBtn: "Clear Table",
    emptySlotLabel: "Open seat",
    removeBtn: "Remove",
    addToParty: "Add to Party",
    inParty: "In Party",
    partyFullMsg: "Party is full (5/5).",
    partyNeed: "Needs",
    partyReady: "Balanced 5-man ready!",
    noticeEyebrow: "Taproom Bulletin",
    noticeTitle: "Notice Board",
    noticeEmpty: "No notices pinned right now.",
    rosterEmpty: "No characters pinned to the board match that filter.",
    lvlPrefix: "Lvl",
    defaultTag: "Notice",
    defaultAuthor: "Anonymous",
    defaultPlayer: "Friend",
    loadRosterError: "Could not load character roster.",
    loadNoticeError: "Could not load notice board.",
    drawerToggleHint: "Click to expand / collapse",
    genEyebrow: "Roster Helper",
    genTitle: "Add Character JSON",
    genHint: "Fill out a character and copy the JSON snippet into characters.json on GitHub.",
    labelPlayer: "Friend / Player",
    labelName: "Character Name",
    labelClass: "Class",
    labelSpec: "Spec",
    labelLevel: "Level",
    labelRole: "Role",
    labelStatus: "Status",
    labelProfessions: "Professions (comma-separated)",
    labelNotesEn: "Notes (English)",
    labelNotesFr: "Notes (French)",
    btnGenerate: "Generate JSON",
    btnCopy: "Copy JSON",
    copiedMsg: "Copied to clipboard!",
    copyFailMsg: "Could not copy automatically—select and copy manually.",
    noticeGenEyebrow: "Bulletin Helper",
    noticeGenTitle: "Add Notice JSON",
    noticeGenHint: "Fill out a notice and copy the JSON snippet into notices.json on GitHub.",
    labelAuthor: "Author / Character",
    labelTagEn: "Tag (English)",
    labelTagFr: "Tag (French)",
    labelPostedEn: "When / Posted (English)",
    labelPostedFr: "When / Posted (French)",
    labelMessageEn: "Message (English)",
    labelMessageFr: "Message (French)",
    btnGenerateNotice: "Generate Notice JSON",
    btnCopyNotice: "Copy Notice JSON"
  },
  fr: {
    pageTitle: "Le Foyer de la Horde — Effectif",
    flagAlt: "Drapeau de la Horde",
    eyebrow: "WoW Forever · Taverne des amis",
    title: "Le Foyer de la Horde",
    subtitle: "Prends une chaise, consulte l'effectif et vois qui est prêt pour une sortie.",
    searchPlaceholder: "Rechercher un perso, un ami, une classe, un métier ou des notes...",
    searchAria: "Rechercher des personnages",
    roleAria: "Filtrer par rôle",
    classFilterAria: "Filtrer par classe",
    professionFilterAria: "Filtrer par métier",
    sortAria: "Trier les personnages",
    viewSwitchAria: "Affichage de l'effectif",
    specialsAria: "Spécialités de la taverne",
    roleAll: "Tous les rôles",
    roleTank: "Tank",
    roleHealer: "Soigneur",
    roleDps: "DPS",
    classAll: "Toutes les classes",
    profAll: "Tous les métiers",
    profAlchemy: "Alchimie",
    profBlacksmithing: "Forge",
    profEnchanting: "Enchantement",
    profEngineering: "Ingénierie",
    profHerbalism: "Herboristerie",
    profLeatherworking: "Travail du cuir",
    profMining: "Minage",
    profSkinning: "Dépeçage",
    profTailoring: "Couture",
    sortLevelDesc: "Niveau : Décroissant",
    sortNameAsc: "Nom : A–Z",
    sortPlayerAsc: "Ami : A–Z",
    viewGrid: "Tous",
    viewByFriend: "Par ami",
    statusLfg: "Cherche groupe",
    statusLeveling: "Montée de niveau",
    statusCrafting: "Métiers / Craft",
    statusOffline: "Hors ligne",
    specialsBadge: "Spécialité du jour",
    nextSpecialBtn: "Tournée suivante",
    partyEyebrow: "Table de donjon",
    partyTitle: "Composeur de groupe (5 joueurs)",
    clearPartyBtn: "Vider la table",
    emptySlotLabel: "Place libre",
    removeBtn: "Retirer",
    addToParty: "Ajouter au groupe",
    inParty: "Dans le groupe",
    partyFullMsg: "Groupe complet (5/5).",
    partyNeed: "Manque",
    partyReady: "Groupe de 5 prêt !",
    noticeEyebrow: "Tableau de la taverne",
    noticeTitle: "Tableau d'affichage",
    noticeEmpty: "Aucune annonce épinglée pour le moment.",
    rosterEmpty: "Aucun personnage sur le tableau ne correspond à ce filtre.",
    lvlPrefix: "Niv.",
    defaultTag: "Annonce",
    defaultAuthor: "Anonyme",
    defaultPlayer: "Ami",
    loadRosterError: "Impossible de charger l'effectif.",
    loadNoticeError: "Impossible de charger le tableau d'affichage.",
    drawerToggleHint: "Cliquer pour ouvrir / réduire",
    genEyebrow: "Outil d'effectif",
    genTitle: "Générer le JSON d'un perso",
    genHint: "Remplis la fiche puis copie le JSON dans characters.json sur GitHub.",
    labelPlayer: "Ami / Joueur",
    labelName: "Nom du personnage",
    labelClass: "Classe",
    labelSpec: "Spécialisation",
    labelLevel: "Niveau",
    labelRole: "Rôle",
    labelStatus: "Statut",
    labelProfessions: "Métiers (séparés par des virgules)",
    labelNotesEn: "Notes (Anglais)",
    labelNotesFr: "Notes (Français)",
    btnGenerate: "Générer le JSON",
    btnCopy: "Copier le JSON",
    copiedMsg: "Copié dans le presse-papiers !",
    copyFailMsg: "Copie auto impossible—sélectionne et copie manuellement.",
    noticeGenEyebrow: "Outil d'affichage",
    noticeGenTitle: "Générer le JSON d'une annonce",
    noticeGenHint: "Remplis l'annonce puis copie le JSON dans notices.json sur GitHub.",
    labelAuthor: "Auteur / Personnage",
    labelTagEn: "Étiquette (Anglais)",
    labelTagFr: "Étiquette (Français)",
    labelPostedEn: "Quand / Publié (Anglais)",
    labelPostedFr: "Quand / Publié (Français)",
    labelMessageEn: "Message (Anglais)",
    labelMessageFr: "Message (Français)",
    btnGenerateNotice: "Générer le JSON d'annonce",
    btnCopyNotice: "Copier le JSON d'annonce"
  }
};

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
  { canonical: "Warrior", en: "Warrior", fr: "Guerrier", color: "#C69B6D" },
  { canonical: "Paladin", en: "Paladin", fr: "Paladin", color: "#F48CBA" },
  { canonical: "Hunter", en: "Hunter", fr: "Chasseur", color: "#AAD372" },
  { canonical: "Rogue", en: "Rogue", fr: "Voleur", color: "#FFF468" },
  { canonical: "Priest", en: "Priest", fr: "Prêtre", color: "#F8FAFC" },
  { canonical: "Warlock", en: "Warlock", fr: "Démoniste", color: "#8788EE" },
  { canonical: "Mage", en: "Mage", fr: "Mage", color: "#3FC7EB" },
  { canonical: "Shaman", en: "Shaman", fr: "Chaman", color: "#0070DD" },
  { canonical: "Druid", en: "Druid", fr: "Druide", color: "#FF7C0A" },
  { canonical: "Death Knight", en: "Death Knight", fr: "Chevalier de la mort", color: "#C41E3A" }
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

const savedLang = localStorage.getItem("hh_lang");
let currentLang = savedLang === "en" || savedLang === "fr" ? savedLang : "fr";
let groupByFriend = false;
let specialIndex = 0;
let partyMembers = [];

let characters = [];
let notices = [];
let rosterLoadFailed = false;
let noticeLoadFailed = false;

function t(key) {
  return I18N[currentLang][key] ?? I18N.fr[key] ?? I18N.en[key] ?? key;
}

function localizedText(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    return value[currentLang] || value.fr || value.en || "";
  }
  return String(value);
}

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

function renderSpecial() {
  const item = TAPROOM_SPECIALS[specialIndex % TAPROOM_SPECIALS.length];
  specialTitle.textContent = currentLang === "fr" ? item.frTitle : item.enTitle;
  specialDesc.textContent = currentLang === "fr" ? item.frDesc : item.enDesc;
}

function renderPartyBuilder() {
  const selectedChars = partyMembers
    .map((key) => characters.find((c) => charKey(c) === key))
    .filter(Boolean);

  let tanks = 0;
  let healers = 0;
  let dps = 0;
  for (const c of selectedChars) {
    const r = canonicalRole(c.role);
    if (r === "Tank") tanks += 1;
    else if (r === "Healer") healers += 1;
    else dps += 1;
  }

  const missing = [];
  if (tanks < 1) missing.push(`${1 - tanks} ${t("roleTank")}`);
  if (healers < 1) missing.push(`${1 - healers} ${t("roleHealer")}`);
  if (dps < 3) missing.push(`${3 - dps} ${t("roleDps")}`);

  if (missing.length === 0 && selectedChars.length === 5) {
    partyStatusEl.textContent = t("partyReady");
  } else if (missing.length > 0) {
    partyStatusEl.textContent = `${t("partyNeed")}: ${missing.join(", ")} (${selectedChars.length}/5)`;
  } else {
    partyStatusEl.textContent = `${selectedChars.length}/5`;
  }

  const slotTemplates = [
    { roleLabel: t("roleTank") },
    { roleLabel: t("roleHealer") },
    { roleLabel: `${t("roleDps")} 1` },
    { roleLabel: `${t("roleDps")} 2` },
    { roleLabel: `${t("roleDps")} 3` }
  ];

  partySlotsEl.innerHTML = "";
  for (let i = 0; i < 5; i++) {
    const member = selectedChars[i] || null;
    const slot = document.createElement("div");
    slot.className = member ? "party-slot filled" : "party-slot";

    if (member) {
      slot.innerHTML = `
        <span class="party-slot-role">${escapeHtml(slotTemplates[i].roleLabel)}</span>
        <span class="party-slot-name">${escapeHtml(member.name)}</span>
        <span class="party-slot-sub">${escapeHtml(t("lvlPrefix"))} ${escapeHtml(String(member.level))} · ${escapeHtml(member.player || t("defaultPlayer"))}</span>
        <button type="button" class="party-slot-remove" data-remove-key="${escapeHtml(charKey(member))}">${escapeHtml(t("removeBtn"))}</button>
      `;
    } else {
      slot.innerHTML = `
        <span class="party-slot-role">${escapeHtml(slotTemplates[i].roleLabel)}</span>
        <span class="party-slot-name">${escapeHtml(t("emptySlotLabel"))}</span>
        <span class="party-slot-sub">—</span>
      `;
    }
    partySlotsEl.appendChild(slot);
  }

  partySlotsEl.querySelectorAll("[data-remove-key]").forEach((btn) => {
    btn.addEventListener("click", () => {
      togglePartyMember(btn.dataset.removeKey);
    });
  });
}

function togglePartyMember(key) {
  const exists = partyMembers.includes(key);
  if (exists) {
    partyMembers = partyMembers.filter((k) => k !== key);
  } else {
    if (partyMembers.length >= 5) {
      partyStatusEl.textContent = t("partyFullMsg");
      return;
    }
    partyMembers.push(key);
  }
  renderPartyBuilder();
  renderRoster();
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAria));
  });

  document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
    el.alt = t(el.dataset.i18nAlt);
  });

  langEnBtn.classList.toggle("active", currentLang === "en");
  langFrBtn.classList.toggle("active", currentLang === "fr");

  renderSpecial();
  renderPartyBuilder();
}

function setLanguage(lang) {
  currentLang = lang === "en" ? "en" : "fr";
  localStorage.setItem("hh_lang", currentLang);
  applyStaticTranslations();
  renderNotices();
  renderRoster();
}

function setViewMode(byFriend) {
  groupByFriend = Boolean(byFriend);
  viewGridBtn.classList.toggle("active", !groupByFriend);
  viewGroupBtn.classList.toggle("active", groupByFriend);
  renderRoster();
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
  renderRoster();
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

function renderNotices() {
  noticeList.innerHTML = "";

  if (noticeLoadFailed) {
    noticeEmpty.textContent = t("loadNoticeError");
    noticeEmpty.classList.remove("hidden");
    return;
  }

  if (!Array.isArray(notices) || notices.length === 0) {
    noticeEmpty.textContent = t("noticeEmpty");
    noticeEmpty.classList.remove("hidden");
    return;
  }

  noticeEmpty.classList.add("hidden");

  for (const notice of notices) {
    const item = document.createElement("article");
    item.className = "notice-card";
    const tag = localizedText(notice.tag) || t("defaultTag");
    const author = notice.author || t("defaultAuthor");
    const posted = localizedText(notice.posted);
    const message = localizedText(notice.message);

    item.innerHTML = `
      <div class="notice-top">
        <span class="notice-tag">${escapeHtml(tag)}</span>
        <span class="notice-meta">${escapeHtml(author)}${posted ? ` · ${escapeHtml(posted)}` : ""}</span>
      </div>
      <p class="notice-text">${escapeHtml(message)}</p>
    `;
    noticeList.appendChild(item);
  }
}

function sortCharacters(list, mode) {
  const copy = [...list];
  if (mode === "nameAsc") {
    copy.sort((a, b) => String(a.name || "").localeCompare(String(b.name || ""), currentLang));
  } else if (mode === "playerAsc") {
    copy.sort((a, b) => {
      const byPlayer = String(a.player || "").localeCompare(String(b.player || ""), currentLang);
      if (byPlayer !== 0) return byPlayer;
      return (Number(b.level) || 0) - (Number(a.level) || 0);
    });
  } else {
    copy.sort((a, b) => {
      const byLevel = (Number(b.level) || 0) - (Number(a.level) || 0);
      if (byLevel !== 0) return byLevel;
      return String(a.name || "").localeCompare(String(b.name || ""), currentLang);
    });
  }
  return copy;
}

function buildCharacterCard(char) {
  const card = document.createElement("article");
  card.className = "card";

  const color = classColor(char.class);
  card.style.borderTopColor = color;

  const classLabel = translateClass(char.class);
  const specLabel = localizedText(char.spec);
  const roleLabel = translateRole(char.role);
  const notesLabel = localizedText(char.notes);
  const playerLabel = char.player || t("defaultPlayer");

  const statusKey = canonicalStatus(char.status);
  const statusLabel = translateStatus(char.status);
  const statusCss = STATUS_MAP[statusKey]?.cssClass || "status-leveling";

  const profs = getCharacterProfessions(char);
  const profHtml =
    profs.length > 0
      ? `<div class="prof-list">${profs.map((p) => `<span class="prof-chip">${escapeHtml(p.label)}</span>`).join("")}</div>`
      : "";

  const key = charKey(char);
  const isInParty = partyMembers.includes(key);

  card.innerHTML = `
    <div class="card-top">
      <h2 class="char-name" style="color: ${escapeHtml(color)}">${escapeHtml(char.name)}</h2>
      <span class="level">${escapeHtml(t("lvlPrefix"))} ${escapeHtml(String(char.level))}</span>
    </div>
    <p class="meta">${escapeHtml(classLabel)}${specLabel ? ` (${escapeHtml(specLabel)})` : ""} · <strong>${escapeHtml(playerLabel)}</strong></p>
    <div class="card-badges">
      <span class="badge">${escapeHtml(roleLabel)}</span>
      <span class="status-pill ${escapeHtml(statusCss)}">${escapeHtml(statusLabel)}</span>
    </div>
    ${profHtml}
    <p class="notes">${escapeHtml(notesLabel)}</p>
    <div class="card-footer-actions">
      <button type="button" class="party-toggle-btn ${isInParty ? "active" : ""}" data-party-key="${escapeHtml(key)}">
        ${escapeHtml(isInParty ? t("inParty") : t("addToParty"))}
      </button>
    </div>
  `;

  const btn = card.querySelector("[data-party-key]");
  btn.addEventListener("click", () => togglePartyMember(key));

  return card;
}

function renderRoster() {
  if (rosterLoadFailed) {
    rosterGrid.className = "grid";
    rosterGrid.innerHTML = "";
    emptyState.textContent = t("loadRosterError");
    emptyState.classList.remove("hidden");
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
  const selectedRole = roleFilter.value;
  const selectedClass = classFilter.value;
  const selectedProf = professionFilter.value;

  const filtered = characters.filter((char) => {
    const charRoleCanonical = canonicalRole(char.role);
    const charClassCanonical = canonicalClass(char.class);
    const charProfs = getCharacterProfessions(char);

    const matchesRole = selectedRole === "ALL" || charRoleCanonical === selectedRole;
    const matchesClass = selectedClass === "ALL" || charClassCanonical === selectedClass;
    const matchesProf =
      selectedProf === "ALL" ||
      charProfs.some((p) => p.canonical.toLowerCase() === selectedProf.toLowerCase());

    const classDisplay = translateClass(char.class);
    const roleDisplay = translateRole(char.role);
    const statusDisplay = translateStatus(char.status);
    const specText = localizedText(char.spec);
    const notesText = localizedText(char.notes);
    const profText = charProfs.map((p) => `${p.canonical} ${p.label}`).join(" ");

    const haystack = [
      char.player,
      char.name,
      typeof char.class === "string" ? char.class : "",
      classDisplay,
      specText,
      typeof char.role === "string" ? char.role : "",
      roleDisplay,
      statusDisplay,
      profText,
      notesText
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery = !query || haystack.includes(query);
    return matchesRole && matchesClass && matchesProf && matchesQuery;
  });

  const sorted = sortCharacters(filtered, sortSelect.value);

  rosterGrid.innerHTML = "";

  if (sorted.length === 0) {
    rosterGrid.className = "grid";
    emptyState.textContent = t("rosterEmpty");
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  if (!groupByFriend) {
    rosterGrid.className = "grid";
    for (const char of sorted) {
      rosterGrid.appendChild(buildCharacterCard(char));
    }
    return;
  }

  rosterGrid.className = "friend-groups";
  const groupsMap = new Map();
  for (const char of sorted) {
    const owner = char.player || t("defaultPlayer");
    if (!groupsMap.has(owner)) {
      groupsMap.set(owner, []);
    }
    groupsMap.get(owner).push(char);
  }

  for (const [owner, chars] of groupsMap.entries()) {
    const section = document.createElement("section");
    section.className = "friend-group";

    const heading = document.createElement("h3");
    heading.className = "friend-group-title";
    heading.textContent = `${owner} (${chars.length})`;

    const subGrid = document.createElement("div");
    subGrid.className = "grid";
    for (const char of chars) {
      subGrid.appendChild(buildCharacterCard(char));
    }

    section.appendChild(heading);
    section.appendChild(subGrid);
    rosterGrid.appendChild(section);
  }
}

function buildNotesField(enText, frText) {
  const en = enText.trim();
  const fr = frText.trim();
  if (en && fr && en !== fr) {
    return { en, fr };
  }
  return fr || en || "";
}

function parseProfessionsInput(raw) {
  return String(raw || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function generateCharacterSnippet() {
  const profList = parseProfessionsInput(genProfessions.value);
  const entry = {
    player: genPlayer.value.trim(),
    name: genName.value.trim(),
    class: genClass.value,
    spec: genSpec.value.trim(),
    level: Number(genLevel.value) || 1,
    role: genRole.value,
    status: genStatus.value,
    professions: profList,
    notes: buildNotesField(genNotesEn.value, genNotesFr.value)
  };

  const formatted = JSON.stringify(entry, null, 2);
  jsonOutput.innerHTML = `<code>${escapeHtml(formatted)}</code>`;
  copyStatus.textContent = "";
}

function generateNoticeSnippet() {
  const entry = {
    author: genNoticeAuthor.value.trim() || t("defaultAuthor"),
    tag: buildNotesField(genNoticeTagEn.value, genNoticeTagFr.value) || t("defaultTag"),
    message: buildNotesField(genNoticeMessageEn.value, genNoticeMessageFr.value),
    posted: buildNotesField(genNoticePostedEn.value, genNoticePostedFr.value)
  };

  const formatted = JSON.stringify(entry, null, 2);
  noticeJsonOutput.innerHTML = `<code>${escapeHtml(formatted)}</code>`;
  copyNoticeStatus.textContent = "";
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

langEnBtn.addEventListener("click", () => setLanguage("en"));
langFrBtn.addEventListener("click", () => setLanguage("fr"));
searchInput.addEventListener("input", renderRoster);
roleFilter.addEventListener("change", renderRoster);
classFilter.addEventListener("change", renderRoster);
professionFilter.addEventListener("change", renderRoster);
sortSelect.addEventListener("change", renderRoster);
viewGridBtn.addEventListener("click", () => setViewMode(false));
viewGroupBtn.addEventListener("click", () => setViewMode(true));

nextSpecialBtn.addEventListener("click", () => {
  specialIndex += 1;
  renderSpecial();
});

clearPartyBtn.addEventListener("click", () => {
  partyMembers = [];
  renderPartyBuilder();
  renderRoster();
});

charGeneratorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  generateCharacterSnippet();
});

copyJsonBtn.addEventListener("click", async () => {
  const text = jsonOutput.textContent.trim();
  if (!text || text === "[]") {
    generateCharacterSnippet();
  }
  try {
    await navigator.clipboard.writeText(jsonOutput.textContent.trim());
    copyStatus.textContent = t("copiedMsg");
  } catch (err) {
    console.error(err);
    copyStatus.textContent = t("copyFailMsg");
  }
});

noticeGeneratorForm.addEventListener("submit", (event) => {
  event.preventDefault();
  generateNoticeSnippet();
});

copyNoticeJsonBtn.addEventListener("click", async () => {
  const text = noticeJsonOutput.textContent.trim();
  if (!text || text === "[]") {
    generateNoticeSnippet();
  }
  try {
    await navigator.clipboard.writeText(noticeJsonOutput.textContent.trim());
    copyNoticeStatus.textContent = t("copiedMsg");
  } catch (err) {
    console.error(err);
    copyNoticeStatus.textContent = t("copyFailMsg");
  }
});

applyStaticTranslations();
loadNotices();
loadCharacters();
