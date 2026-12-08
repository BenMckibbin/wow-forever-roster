const rosterGrid = document.getElementById("rosterGrid");
const partyCandidatesGrid = document.getElementById("partyCandidatesGrid");
const wallOfFameGrid = document.getElementById("wallOfFameGrid");
const calendarList = document.getElementById("calendarList");
const calendarEmpty = document.getElementById("calendarEmpty");
const calCategoryFilter = document.getElementById("calCategoryFilter");
const calShowPast = document.getElementById("calShowPast");

const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const classFilter = document.getElementById("classFilter");
const professionFilter = document.getElementById("professionFilter");
const sortSelect = document.getElementById("sortSelect");
const viewGridBtn = document.getElementById("viewGridBtn");
const viewGroupBtn = document.getElementById("viewGroupBtn");
const emptyState = document.getElementById("emptyState");

const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const VALID_TABS = ["roster", "calendar", "party", "wall", "helpers", "map"];
const tabPanels = {
  roster: document.getElementById("panelRoster"),
  calendar: document.getElementById("panelCalendar"),
  party: document.getElementById("panelParty"),
  wall: document.getElementById("panelWall"),
  helpers: document.getElementById("panelHelpers"),
  map: document.getElementById("panelMap")
};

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

const charModal = document.getElementById("charModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const modalClassIconWrap = document.getElementById("modalClassIconWrap");
const modalPlayerRole = document.getElementById("modalPlayerRole");
const modalCharName = document.getElementById("modalCharName");
const modalClassSpec = document.getElementById("modalClassSpec");
const modalBadges = document.getElementById("modalBadges");
const modalProfessions = document.getElementById("modalProfessions");
const modalType = document.getElementById("modalType");
const modalServerFaction = document.getElementById("modalServerFaction");
const modalSchedule = document.getElementById("modalSchedule");
const modalNotes = document.getElementById("modalNotes");
const modalBioBlock = document.getElementById("modalBioBlock");
const modalBio = document.getElementById("modalBio");
const modalPartyBtn = document.getElementById("modalPartyBtn");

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

const eventGeneratorForm = document.getElementById("eventGeneratorForm");
const genEventDate = document.getElementById("genEventDate");
const genEventTime = document.getElementById("genEventTime");
const genEventCategory = document.getElementById("genEventCategory");
const genEventHost = document.getElementById("genEventHost");
const genEventTitleEn = document.getElementById("genEventTitleEn");
const genEventTitleFr = document.getElementById("genEventTitleFr");
const genEventDetailsEn = document.getElementById("genEventDetailsEn");
const genEventDetailsFr = document.getElementById("genEventDetailsFr");
const eventJsonOutput = document.getElementById("eventJsonOutput");
const copyEventJsonBtn = document.getElementById("copyEventJsonBtn");
const copyEventStatus = document.getElementById("copyEventStatus");

const wowsimsInput = document.getElementById("wowsimsInput");
const parseWoWSimsBtn = document.getElementById("parseWoWSimsBtn");
const wowsimsStatus = document.getElementById("wowsimsStatus");

const modalIdentityMeta = document.getElementById("modalIdentityMeta");
const modalReadiness = document.getElementById("modalReadiness");
const modalLocation = document.getElementById("modalLocation");
const modalSkillsBlock = document.getElementById("modalSkillsBlock");
const modalSkillsText = document.getElementById("modalSkillsText");
const modalGearBlock = document.getElementById("modalGearBlock");
const modalGearText = document.getElementById("modalGearText");
const modalProgressionBlock = document.getElementById("modalProgressionBlock");
const modalProgressionText = document.getElementById("modalProgressionText");
const modalRawBlock = document.getElementById("modalRawBlock");
const modalRawPre = document.getElementById("modalRawPre");

const mapPinsLayer = document.getElementById("mapPinsLayer");
const mapSummary = document.getElementById("mapSummary");
const mapSelectedTitle = document.getElementById("mapSelectedTitle");
const mapSelectedMeta = document.getElementById("mapSelectedMeta");
const mapSelectedNotes = document.getElementById("mapSelectedNotes");
const mapOpenModalBtn = document.getElementById("mapOpenModalBtn");

const ZONE_MAP_PINS = {
  "orgrimmar": { x: 54, y: 38 },
  "thunder bluff": { x: 46, y: 50 },
  "les pitons du tonnerre": { x: 46, y: 50 },
  "undercity": { x: 61, y: 27 },
  "fossoyeuse": { x: 61, y: 27 },
  "the barrens": { x: 52, y: 56 },
  "les tarides": { x: 52, y: 56 },
  "durotar": { x: 56, y: 44 },
  "stonetalon mountains": { x: 45, y: 42 },
  "les serres-rocheuses": { x: 45, y: 42 }
};

const I18N = {
  en: {
    pageTitle: "The Horde Hearth — Roster",
    flagAlt: "Horde Flag",
    eyebrow: "WoW Forever · Friends' Taproom",
    title: "The Horde Hearth",
    subtitle: "Pull up a chair, browse the roster, and see who is ready for a run.",
    tabNavAria: "Tavern sections",
    tabRoster: "Roster",
    tabParty: "5-Man Party",
    tabWall: "Wall of Fame",
    tabCalendar: "Calendar",
    tabHelpers: "JSON Helpers",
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
    partyPickTitle: "Pick Characters for the Group",
    emptySlotLabel: "Open seat",
    removeBtn: "Remove",
    addToParty: "Add to Party",
    inParty: "In Party",
    partyFullMsg: "Party is full (5/5).",
    partyNeed: "Needs",
    partyReady: "Balanced 5-man ready!",
    wallEyebrow: "Class Emblems",
    wallTitle: "Wall of Fame",
    wallHint: "Click a class emblem to filter the roster to that class.",
    wallCountSuffix: "chars",
    wallMaxPrefix: "Top",
    wallNone: "No characters yet",
    calEyebrow: "Event Scroll",
    calTitle: "Taproom Calendar",
    calCatAria: "Filter by event category",
    calCatAll: "All Categories",
    calCatDungeon: "Dungeon",
    calCatCrafting: "Crafting",
    calCatLeveling: "Leveling",
    calCatNews: "News",
    calShowPast: "Show past events",
    calEmpty: "No events listed on the scroll.",
    calLoadError: "Could not load the calendar scroll.",
    calHostedBy: "Posted by",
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
    modalCloseAria: "Close character details",
    detailType: "Character Type",
    detailServer: "Server / Faction",
    detailSchedule: "Availability",
    detailNotes: "Notes",
    detailBio: "Tavern Bio",
    typeMain: "Main",
    typeAlt: "Alt",
    defaultFaction: "Horde",
    notSpecified: "Not specified",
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
    btnCopyNotice: "Copy Notice JSON",
    eventGenEyebrow: "Calendar Helper",
    eventGenTitle: "Add Event JSON",
    eventGenHint: "Fill out an event or news item and copy the JSON snippet into events.json on GitHub.",
    labelEventDate: "Date",
    labelEventTime: "Time",
    labelEventCategory: "Category",
    labelEventHost: "Host / Author",
    labelTitleEn: "Title (English)",
    labelTitleFr: "Title (French)",
    labelDetailsEn: "Details (English)",
    labelDetailsFr: "Details (French)",
    btnGenerateEvent: "Generate Event JSON",
    btnCopyEvent: "Copy Event JSON", 
    detailIdentityMeta: "Identity & XP",
    detailReadiness: "Hearth / Gold / Bags",
    detailLocation: "Location & Group",
    detailSkills: "Professions, Skills & Recipes",
    detailGear: "Gear, Enchants & Stats",
    detailProgression: "Attunements & Reputations",
    detailRawExport: "Raw Addon / WoWSims Snapshot"
  },
  fr: {
    pageTitle: "Le Foyer de la Horde — Effectif",
    flagAlt: "Drapeau de la Horde",
    eyebrow: "WoW Forever · Taverne des amis",
    title: "Le Foyer de la Horde",
    subtitle: "Prends une chaise, consulte l'effectif et vois qui est prêt pour une sortie.",
    tabNavAria: "Sections de la taverne",
    tabRoster: "Effectif",
    tabParty: "Groupe (5)",
    tabWall: "Mur des classes",
    tabCalendar: "Calendrier",
    tabHelpers: "Outils JSON",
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
    partyPickTitle: "Choisir des personnages pour le groupe",
    emptySlotLabel: "Place libre",
    removeBtn: "Retirer",
    addToParty: "Ajouter au groupe",
    inParty: "Dans le groupe",
    partyFullMsg: "Groupe complet (5/5).",
    partyNeed: "Manque",
    partyReady: "Groupe de 5 prêt !",
    wallEyebrow: "Emblèmes des classes",
    wallTitle: "Mur des classes",
    wallHint: "Clique sur l'emblème d'une classe pour filtrer l'effectif.",
    wallCountSuffix: "persos",
    wallMaxPrefix: "Max",
    wallNone: "Aucun perso",
    calEyebrow: "Parchemin des événements",
    calTitle: "Calendrier de la taverne",
    calCatAria: "Filtrer par catégorie",
    calCatAll: "Toutes les catégories",
    calCatDungeon: "Donjon",
    calCatCrafting: "Métiers",
    calCatLeveling: "Montée de niveau",
    calCatNews: "Nouvelles",
    calShowPast: "Inclure les dates passées",
    calEmpty: "Aucun événement prévu sur le parchemin.",
    calLoadError: "Impossible de charger le calendrier.",
    calHostedBy: "Publié par",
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
    modalCloseAria: "Fermer la fiche du personnage",
    detailType: "Type de perso",
    detailServer: "Serveur / Faction",
    detailSchedule: "Disponibilités",
    detailNotes: "Notes",
    detailBio: "Histoire de taverne",
    typeMain: "Principal",
    typeAlt: "Reroll",
    defaultFaction: "Horde",
    notSpecified: "Non précisé",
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
    btnCopyNotice: "Copier le JSON d'annonce",
    eventGenEyebrow: "Outil du calendrier",
    eventGenTitle: "Générer le JSON d'un événement",
    eventGenHint: "Remplis l'événement ou l'annonce puis copie le JSON dans events.json sur GitHub.",
    labelEventDate: "Date",
    labelEventTime: "Heure",
    labelEventCategory: "Catégorie",
    labelEventHost: "Hôte / Auteur",
    labelTitleEn: "Titre (Anglais)",
    labelTitleFr: "Titre (Français)",
    labelDetailsEn: "Détails (Anglais)",
    labelDetailsFr: "Détails (Français)",
    btnGenerateEvent: "Générer le JSON d'événement",
    btnCopyEvent: "Copier le JSON d'événement",
    detailIdentityMeta: "Identité & XP",
    detailReadiness: "Pierre / Or / Sacs",
    detailLocation: "Position & Groupe",
    detailSkills: "Métiers, Compétences & Recettes",
    detailGear: "Équipement, Enchantements & Stats",
    detailProgression: "Accès & Réputations",
    detailRawExport: "Export brut (Addon / WoWSims)"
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

const VALID_TABS = ["roster", "party", "wall", "calendar", "helpers"];
const savedLang = localStorage.getItem("hh_lang");
const savedTab = localStorage.getItem("hh_tab");

let currentLang = savedLang === "en" || savedLang === "fr" ? savedLang : "fr";
let activeTab = VALID_TABS.includes(savedTab) ? savedTab : "roster";
let groupByFriend = false;
let specialIndex = 0;
let partyMembers = [];
let activeModalCharKey = null;

let characters = [];
let notices = [];
let events = [];
let rosterLoadFailed = false;
let noticeLoadFailed = false;
let eventLoadFailed = false;

let selectedMapChar = null;

function getCharacterMapPosition(char) {
  const loc = char.location || {};
  const custom = loc.mapCoords;
  if (custom && typeof custom.x === "number" && typeof custom.y === "number") {
    return {
      x: Math.max(2, Math.min(98, custom.x)),
      y: Math.max(2, Math.min(98, custom.y))
    };
  }

  const zoneRaw = loc.zone;
  const candidates = [
    typeof zoneRaw === "string" ? zoneRaw : "",
    zoneRaw?.en || "",
    zoneRaw?.fr || ""
  ]
    .map((s) => String(s).trim().toLowerCase())
    .filter(Boolean);

  for (const name of candidates) {
    if (ZONE_MAP_PINS[name]) return ZONE_MAP_PINS[name];
  }
  return null;
}

function selectMapCharacter(char) {
  selectedMapChar = char;
  if (!char) {
    mapSelectedTitle.textContent = t("mapSelectPrompt");
    mapSelectedMeta.textContent = "";
    mapSelectedNotes.textContent = "";
    mapOpenModalBtn?.classList.add("hidden");
    return;
  }

  const loc = char.location || {};
  const zoneText = localizedText(loc.zone);
  const subzoneText = localizedText(loc.subzone);
  const placeLabel = [zoneText, subzoneText, loc.coords].filter(Boolean).join(" · ");

  mapSelectedTitle.textContent = `${char.name} (${t("lvlPrefix")} ${char.level})`;
  mapSelectedMeta.textContent = [
    translateClass(char.class),
    char.player || t("defaultPlayer"),
    placeLabel
  ]
    .filter(Boolean)
    .join(" · ");
  mapSelectedNotes.textContent = localizedText(char.notes) || "";
  mapOpenModalBtn?.classList.remove("hidden");
  renderMapPins();
}

function renderMapPins() {
  if (!mapPinsLayer) return;
  mapPinsLayer.innerHTML = "";

  const pinned = characters
    .map((char) => ({ char, pos: getCharacterMapPosition(char) }))
    .filter((item) => Boolean(item.pos));

  if (mapSummary) {
    mapSummary.textContent = currentLang === "fr"
      ? `${pinned.length} personnage(s) placé(s) sur la carte`
      : `${pinned.length} character(s) pinned on the map`;
  }

  for (const { char, pos } of pinned) {
    const btn = document.createElement("button");
    btn.type = "button";
    const isSelected = selectedMapChar && charKey(selectedMapChar) === charKey(char);
    btn.className = isSelected ? "map-pin active" : "map-pin";
    btn.style.left = `${pos.x}%`;
    btn.style.top = `${pos.y}%`;

    const color = classColor(char.class);
    btn.innerHTML = `
      <span class="map-pin-dot" style="background:${escapeHtml(color)}"></span>
      <span>${escapeHtml(char.name)}</span>
    `;

    btn.addEventListener("click", () => selectMapCharacter(char));
    mapPinsLayer.appendChild(btn);
  }
}

mapOpenModalBtn?.addEventListener("click", () => {
  if (selectedMapChar) {
    openCharacterModal(selectedMapChar);
  }
});

function t(key) {
  return I18N[currentLang]?.[key] ?? I18N.fr[key] ?? I18N.en[key] ?? key;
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

function setActiveTab(tabName) {
  activeTab = VALID_TABS.includes(tabName) ? tabName : "roster";
  localStorage.setItem("hh_tab", activeTab);

  tabButtons.forEach((btn) => {
    const isSelected = btn.dataset.tab === activeTab;
    btn.classList.toggle("active", isSelected);
    btn.setAttribute("aria-selected", String(isSelected));
  });

  Object.entries(tabPanels).forEach(([key, panel]) => {
    if (panel) panel.classList.toggle("active", key === activeTab);
  });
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
  return entry ? entry.color : "#8e1717";
}

function renderClassIconHtml(classValue) {
  const entry = findClassEntry(classValue);
  const color = entry ? entry.color : "#e6c854";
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

function openCharacterModal(char) {
  if (!charModal || typeof charModal.showModal !== "function") return;
  activeModalCharKey = charKey(char);

  const color = classColor(char.class);
  const cardEl = charModal.querySelector(".modal-card");
  if (cardEl) cardEl.style.borderTopColor = color;

  modalClassIconWrap.style.borderColor = color;
  modalClassIconWrap.innerHTML = renderClassIconHtml(char.class);

  const playerLabel = char.player || t("defaultPlayer");
  const roleLabel = translateRole(char.role);
  modalPlayerRole.textContent = `${playerLabel} · ${roleLabel}`;

  modalCharName.textContent = `${char.name} (${t("lvlPrefix")} ${char.level})`;
  modalCharName.style.color = color;

  const classLabel = translateClass(char.class);
  const specLabel = localizedText(char.spec);
  modalClassSpec.textContent = specLabel ? `${classLabel} — ${specLabel}` : classLabel;

  const statusKey = canonicalStatus(char.status);
  const statusLabel = translateStatus(char.status);
  const statusCss = STATUS_MAP[statusKey]?.cssClass || "status-leveling";
  modalBadges.innerHTML = `
    <span class="badge">${escapeHtml(roleLabel)}</span>
    <span class="status-pill ${escapeHtml(statusCss)}">${escapeHtml(statusLabel)}</span>
  `;

  const profs = getCharacterProfessions(char);
  modalProfessions.innerHTML =
    profs.length > 0
      ? profs.map((p) => `<span class="prof-chip">${escapeHtml(p.label)}</span>`).join("")
      : "";

  const isMain = String(char.mainOrAlt || "").toLowerCase() === "main";
  modalType.textContent = isMain ? t("typeMain") : t("typeAlt");

  const serverText = localizedText(char.server) || "WoW Forever";
  const factionText = localizedText(char.faction) || t("defaultFaction");
  modalServerFaction.textContent = `${serverText} · ${factionText}`;

  const scheduleText = localizedText(char.playSchedule);
  modalSchedule.textContent = scheduleText || t("notSpecified");

  modalNotes.textContent = localizedText(char.notes) || "—";

  const bioText = localizedText(char.bio);
  if (bioText) {
    modalBio.textContent = bioText;
    modalBioBlock.classList.remove("hidden");
  } else {
    modalBio.textContent = "";
    modalBioBlock.classList.add("hidden");
  }

  syncModalPartyButton();
  charModal.showModal();
}

function generateEventSnippet() {
  const slugBase = (genEventTitleEn.value || genEventTitleFr.value || "event")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24);
  const datePart = (genEventDate.value || "date").trim();
  const entry = {
    id: `${datePart}-${slugBase || "event"}`,
    date: datePart,
    time: (genEventTime?.value || "").trim(),
    category: genEventCategory?.value || "Dungeon",
    host: (genEventHost?.value || "").trim() || t("defaultAuthor"),
    title: buildNotesField(genEventTitleEn?.value || "", genEventTitleFr?.value || ""),
    details: buildNotesField(genEventDetailsEn?.value || "", genEventDetailsFr?.value || "")
  };

  const formatted = JSON.stringify(entry, null, 2);
  if (eventJsonOutput) {
    eventJsonOutput.innerHTML = `<code>${escapeHtml(formatted)}</code>`;
  }
  if (copyEventStatus) {
    copyEventStatus.textContent = "";
  }
}

if (eventGeneratorForm) {
  eventGeneratorForm.addEventListener("submit", (event) => {
    event.preventDefault();
    generateEventSnippet();
  });
}

if (copyEventJsonBtn) {
  copyEventJsonBtn.addEventListener("click", async () => {
    const text = eventJsonOutput?.textContent?.trim() || "";
    if (!text || text === "[]") {
      generateEventSnippet();
    }
    try {
      await navigator.clipboard.writeText(eventJsonOutput?.textContent?.trim() || "");
      if (copyEventStatus) copyEventStatus.textContent = t("copiedMsg");
    } catch (err) {
      console.error(err);
      if (copyEventStatus) copyEventStatus.textContent = t("copyFailMsg");
    }
  });
}

function syncModalPartyButton() {
  if (!activeModalCharKey) return;
  const isInParty = partyMembers.includes(activeModalCharKey);
  modalPartyBtn.textContent = isInParty ? t("inParty") : t("addToParty");
  modalPartyBtn.classList.toggle("active", isInParty);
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

  partyCandidatesGrid.innerHTML = "";
  const sortedByLvl = sortCharacters(characters, "levelDesc");
  for (const char of sortedByLvl) {
    partyCandidatesGrid.appendChild(buildCharacterCard(char));
  }
}

function renderWallOfFame() {
  wallOfFameGrid.innerHTML = "";

  for (const cls of CLASS_DATA) {
    const matching = characters.filter((c) => canonicalClass(c.class) === cls.canonical);
    const highestLvl = matching.reduce(
      (max, c) => Math.max(max, Number(c.level) || 0),
      0
    );

    const card = document.createElement("article");
    card.className = "wall-card";
    card.style.borderTopColor = cls.color;

    const label = cls[currentLang] || cls.canonical;
    const statLine =
      matching.length > 0
        ? `${matching.length} ${t("wallCountSuffix")} · ${t("wallMaxPrefix")} ${t("lvlPrefix")} ${highestLvl}`
        : t("wallNone");

    card.innerHTML = `
      <div class="wall-emblem-box" style="border-color: ${escapeHtml(cls.color)}">
        ${renderClassIconHtml(cls.canonical)}
      </div>
      <h3 class="wall-class-name" style="color: ${escapeHtml(cls.color)}">${escapeHtml(label)}</h3>
      <p class="wall-stats">${escapeHtml(statLine)}</p>
    `;

    card.addEventListener("click", () => {
      classFilter.value = cls.canonical;
      renderRoster();
      setActiveTab("roster");
    });

    wallOfFameGrid.appendChild(card);
  }
}

function formatEventDate(dateStr) {
  if (!dateStr) return "";
  const parts = String(dateStr).split("-");
  if (parts.length === 3) {
    const dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (!Number.isNaN(dt.getTime())) {
      return dt.toLocaleDateString(currentLang === "fr" ? "fr-CA" : "en-US", {
        month: "short",
        day: "numeric"
      });
    }
  }
  return String(dateStr);
}

function isPastEvent(dateStr) {
  if (!dateStr) return false;
  const today = new Date();
  const todayIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return String(dateStr) < todayIso;
}

function translateEventCategory(cat) {
  const keyMap = {
    Dungeon: "calCatDungeon",
    Crafting: "calCatCrafting",
    Leveling: "calCatLeveling",
    News: "calCatNews"
  };
  return keyMap[cat] ? t(keyMap[cat]) : String(cat || "");
}

async function loadEvents() {
  try {
    const response = await fetch("./events.json");
    if (!response.ok) throw new Error("Failed to load events.json");
    const data = await response.json();
    events = Array.isArray(data) ? data : [];
    eventLoadFailed = false;
  } catch (err) {
    eventLoadFailed = true;
    console.error(err);
  }
  renderCalendar();
}

function renderCalendar() {
  if (!calendarList || !calendarEmpty) return;
  calendarList.innerHTML = "";

  if (eventLoadFailed) {
    calendarEmpty.textContent = t("calLoadError");
    calendarEmpty.classList.remove("hidden");
    return;
  }

  const selectedCategory = calCategoryFilter ? calCategoryFilter.value : "ALL";
  const includePast = calShowPast ? calShowPast.checked : false;

  const filtered = events
    .filter((ev) => {
      const catMatches = selectedCategory === "ALL" || ev.category === selectedCategory;
      const dateMatches = includePast || !isPastEvent(ev.date);
      return catMatches && dateMatches;
    })
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

  if (filtered.length === 0) {
    calendarEmpty.textContent = t("calEmpty");
    calendarEmpty.classList.remove("hidden");
    return;
  }

  calendarEmpty.classList.add("hidden");

  for (const ev of filtered) {
    const entry = document.createElement("article");
    entry.className = "scroll-entry";

    const dateText = formatEventDate(ev.date);
    const timeText = ev.time ? String(ev.time) : "";
    const catText = translateEventCategory(ev.category);
    const titleText = localizedText(ev.title);
    const detailsText = localizedText(ev.details);
    const hostText = ev.host ? `${t("calHostedBy")} ${ev.host}` : "";

    entry.innerHTML = `
      <div class="scroll-date-box">
        <span class="scroll-date-main">${escapeHtml(dateText)}</span>
        ${timeText ? `<span class="scroll-date-time">${escapeHtml(timeText)}</span>` : ""}
      </div>
      <div>
        <div class="scroll-entry-top">
          <h3 class="scroll-entry-title">${escapeHtml(titleText)}</h3>
          <div class="card-badges">
            ${catText ? `<span class="badge">${escapeHtml(catText)}</span>` : ""}
            ${hostText ? `<span class="scroll-entry-host">${escapeHtml(hostText)}</span>` : ""}
          </div>
        </div>
        ${detailsText ? `<p class="scroll-entry-desc">${escapeHtml(detailsText)}</p>` : ""}
      </div>
    `;
    calendarList.appendChild(entry);
  }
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
  syncModalPartyButton();
  renderPartyBuilder();
  renderRoster();
}

function applyStaticTranslations() {
  document.documentElement.lang = currentLang;
  document.title = t("pageTitle");

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const translated = t(el.dataset.i18n);
    if (translated) {
      el.textContent = translated;
    }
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
  renderWallOfFame();
  renderCalendar();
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
  renderWallOfFame();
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
      <div class="card-title-group">
        <span class="class-icon-wrap" style="border-color: ${escapeHtml(color)}">${renderClassIconHtml(char.class)}</span>
        <h2 class="char-name" style="color: ${escapeHtml(color)}">${escapeHtml(char.name)}</h2>
      </div>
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
  btn.addEventListener("click", (event) => {
    event.stopPropagation();
    togglePartyMember(key);
  });

  card.addEventListener("click", () => openCharacterModal(char));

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

function guessCanonicalRoleFromClass(className) {
  const c = canonicalClass(className).toLowerCase();
  if (c === "warrior" || c === "paladin" || c === "druid") return "Tank";
  if (c === "priest" || c === "shaman") return "Healer";
  return "DPS";
}

function extractWoWSimsCharacter(raw) {
  const parsed = JSON.parse(raw);
  // Support either a top-level character object or a wrapper like { character: {...} } or an array
  const obj = Array.isArray(parsed)
    ? parsed[0] || {}
    : parsed.character || parsed.player || parsed;

  const rawClass = obj.class || parsed.class || "Warrior";
  const matchedClass = canonicalClass(rawClass) || "Warrior";
  const level = Number(obj.level ?? parsed.level ?? 1) || 1;
  const name = String(obj.name || parsed.name || "").trim();

  let spec = "";
  if (typeof obj.spec === "string") {
    spec = obj.spec;
  } else if (obj.spec && typeof obj.spec === "object") {
    spec = obj.spec.name || obj.spec[currentLang] || obj.spec.en || obj.spec.fr || "";
  } else if (typeof obj.talents === "string") {
    spec = obj.talents;
  }

  return {
    name,
    class: matchedClass,
    spec: String(spec).trim(),
    level,
    role: guessCanonicalRoleFromClass(matchedClass)
  };
}

function formatCopperToGold(copper) {
  const total = Number(copper);
  if (!Number.isFinite(total) || total <= 0) return "";
  const gold = Math.floor(total / 10000);
  const silver = Math.floor((total % 10000) / 100);
  const remCopper = total % 100;
  return `${gold}g ${silver}s ${remCopper}c`;
}

function toggleModalSection(blockEl, textEl, content) {
  if (!blockEl || !textEl) return;
  if (content && String(content).trim()) {
    textEl.textContent = content;
    blockEl.classList.remove("hidden");
  } else {
    textEl.textContent = "";
    blockEl.classList.add("hidden");
  }
}

function openCharacterModal(char) {
  if (!charModal || typeof charModal.showModal !== "function") return;
  activeModalCharKey = charKey(char);

  const identity = char.identity || {};
  const playstyle = char.playstyle || {};
  const skills = char.skills || {};
  const gear = char.gear || {};
  const readiness = char.readiness || {};
  const location = char.location || {};
  const tavern = char.tavern || {};

  const color = classColor(char.class);
  const cardEl = charModal.querySelector(".modal-card");
  if (cardEl) cardEl.style.borderTopColor = color;

  modalClassIconWrap.style.borderColor = color;
  modalClassIconWrap.innerHTML = renderClassIconHtml(char.class);

  const playerLabel = char.player || t("defaultPlayer");
  const roleLabel = translateRole(char.role);
  const guildName = identity.guild?.name ? ` · <${identity.guild.name}>` : "";
  modalPlayerRole.textContent = `${playerLabel} · ${roleLabel}${guildName}`;

  modalCharName.textContent = `${char.name} (${t("lvlPrefix")} ${char.level})`;
  modalCharName.style.color = color;

  const classLabel = translateClass(char.class);
  const specLabel = localizedText(char.spec);
  const offSpecLabel = localizedText(playstyle.offSpec);
  const stanceLabel = localizedText(playstyle.stanceOrAura);
  const specParts = [specLabel, offSpecLabel ? `Off: ${offSpecLabel}` : "", stanceLabel].filter(Boolean);
  modalClassSpec.textContent = specParts.length > 0 ? `${classLabel} — ${specParts.join(" · ")}` : classLabel;

  const statusKey = canonicalStatus(char.status);
  const statusLabel = translateStatus(char.status);
  const statusCss = STATUS_MAP[statusKey]?.cssClass || "status-leveling";
  modalBadges.innerHTML = `
    <span class="badge">${escapeHtml(roleLabel)}</span>
    <span class="status-pill ${escapeHtml(statusCss)}">${escapeHtml(statusLabel)}</span>
  `;

  const profs = getCharacterProfessions(char);
  modalProfessions.innerHTML =
    profs.length > 0
      ? profs.map((p) => `<span class="prof-chip">${escapeHtml(p.label)}</span>`).join("")
      : "";

  const isMain = String(char.mainOrAlt || identity.mainOrAlt || "").toLowerCase() === "main";
  modalType.textContent = isMain ? t("typeMain") : t("typeAlt");

  const serverText = localizedText(char.server || identity.realm) || "WoW Forever";
  const factionText = localizedText(char.faction || identity.faction) || t("defaultFaction");
  modalServerFaction.textContent = `${serverText} · ${factionText}`;

  const raceText = localizedText(identity.race);
  const sexText = localizedText(identity.sex);
  const xpText =
    identity.xp && typeof identity.xp.current === "number" && typeof identity.xp.max === "number"
      ? `XP ${identity.xp.current}/${identity.xp.max}`
      : "";
  const idParts = [raceText, sexText, xpText, identity.key].filter(Boolean);
  modalIdentityMeta.textContent = idParts.length > 0 ? idParts.join(" · ") : t("notSpecified");

  const scheduleText = localizedText(char.playSchedule || tavern.playSchedule);
  modalSchedule.textContent = scheduleText || t("notSpecified");

  const hearthText = localizedText(readiness.hearthstoneLocation);
  const goldText = formatCopperToGold(readiness.moneyCopper);
  const bagText =
    readiness.bags && typeof readiness.bags.free === "number" && typeof readiness.bags.total === "number"
      ? `Bags ${readiness.bags.free}/${readiness.bags.total} free`
      : "";
  const readyParts = [
    hearthText ? `Hearth: ${hearthText}` : "",
    goldText,
    bagText
  ].filter(Boolean);
  modalReadiness.textContent = readyParts.length > 0 ? readyParts.join(" · ") : t("notSpecified");

  const zoneText = localizedText(location.zone);
  const subzoneText = localizedText(location.subzone);
  const groupText = Array.isArray(location.groupSnapshot) && location.groupSnapshot.length > 0
    ? `Party: ${location.groupSnapshot.join(", ")}`
    : "";
  const locParts = [zoneText, subzoneText, location.coords, groupText].filter(Boolean);
  modalLocation.textContent = locParts.length > 0 ? locParts.join(" · ") : t("notSpecified");

  modalNotes.textContent = localizedText(char.notes) || "—";

  const bioText = localizedText(char.bio || tavern.bio);
  if (bioText) {
    modalBio.textContent = bioText;
    modalBioBlock.classList.remove("hidden");
  } else {
    modalBio.textContent = "";
    modalBioBlock.classList.add("hidden");
  }

  const primaryProfLines = (skills.primaryProfessions || []).map(
    (p) => `${p.name} (${p.rank}/${p.maxRank}${p.tier ? `, ${p.tier}` : ""})`
  );
  const secondaryLines = (skills.secondarySkills || []).map(
    (s) => `${s.name} (${s.rank}/${s.maxRank})`
  );
  const weaponLines = (skills.weaponSkills || []).map(
    (w) => `${w.name} (${w.rank}/${w.maxRank})`
  );
  const recipeLine = Array.isArray(skills.recipes) && skills.recipes.length > 0
    ? `Recipes: ${skills.recipes.join(", ")}`
    : "";
  const skillSummary = [
    primaryProfLines.length ? `Professions: ${primaryProfLines.join(", ")}` : "",
    secondaryLines.length ? `Secondary: ${secondaryLines.join(", ")}` : "",
    weaponLines.length ? `Weapons/Def: ${weaponLines.join(", ")}` : "",
    recipeLine
  ]
    .filter(Boolean)
    .join(" | ");
  toggleModalSection(modalSkillsBlock, modalSkillsText, skillSummary);

  const equippedLines = (gear.equipped || []).map(
    (g) => `${g.slot}: ${g.item}${g.enchant ? ` [${g.enchant}]` : ""}${g.ilvl ? ` (iLvl ${g.ilvl})` : ""}`
  );
  const statsLine = localizedText(gear.statsSummary);
  const ilvlLine = gear.avgItemLevel ? `Avg iLvl: ${gear.avgItemLevel}` : "";
  const gearSummary = [ilvlLine, statsLine, equippedLines.join(" · ")].filter(Boolean).join(" | ");
  toggleModalSection(modalGearBlock, modalGearText, gearSummary);

  const progParts = [
    Array.isArray(readiness.attunements) && readiness.attunements.length
      ? `Attunements: ${readiness.attunements.join(", ")}`
      : "",
    Array.isArray(readiness.reputations) && readiness.reputations.length
      ? `Reputations: ${readiness.reputations.join(", ")}`
      : "",
    Array.isArray(readiness.currencies) && readiness.currencies.length
      ? `Currencies: ${readiness.currencies.join(", ")}`
      : ""
  ]
    .filter(Boolean)
    .join(" | ");
  toggleModalSection(modalProgressionBlock, modalProgressionText, progParts);

  if (modalRawBlock && modalRawPre) {
    const rawStr = typeof char.rawExport === "string"
      ? char.rawExport.trim()
      : char.rawExport
        ? JSON.stringify(char.rawExport, null, 2)
        : "";
    if (rawStr) {
      modalRawPre.innerHTML = `<code>${escapeHtml(rawStr)}</code>`;
      modalRawBlock.classList.remove("hidden");
    } else {
      modalRawPre.innerHTML = `<code></code>`;
      modalRawBlock.classList.add("hidden");
    }
  }

  syncModalPartyButton();
  charModal.showModal();
}

parseWoWSimsBtn?.addEventListener("click", () => {
  const text = (wowsimsInput?.value || "").trim();
  if (!text) {
    wowsimsStatus.textContent = currentLang === "fr"
      ? "Colle d'abord un JSON WoWSims."
      : "Paste a WoWSims JSON snippet first.";
    return;
  }

  try {
    const data = extractWoWSimsCharacter(text);
    if (data.name) genName.value = data.name;
    genClass.value = data.class;
    genSpec.value = data.spec;
    genLevel.value = data.level;
    genRole.value = data.role;
    if (!genPlayer.value.trim()) {
      genPlayer.value = t("defaultPlayer");
    }

    generateCharacterSnippet();
    wowsimsStatus.textContent = currentLang === "fr"
      ? "Données WoWSims importées dans le générateur."
      : "WoWSims data loaded into the generator.";
  } catch (err) {
    console.error(err);
    wowsimsStatus.textContent = currentLang === "fr"
      ? "JSON invalide — vérifie le format collé."
      : "Invalid JSON — check the pasted text.";
  }
});

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
});

langEnBtn.addEventListener("click", () => setLanguage("en"));
langFrBtn.addEventListener("click", () => setLanguage("fr"));
searchInput.addEventListener("input", renderRoster);
roleFilter.addEventListener("change", renderRoster);
classFilter.addEventListener("change", renderRoster);
professionFilter.addEventListener("change", renderRoster);
sortSelect.addEventListener("change", renderRoster);
viewGridBtn.addEventListener("click", () => setViewMode(false));
viewGroupBtn.addEventListener("click", () => setViewMode(true));

if (calCategoryFilter) {
  calCategoryFilter.addEventListener("change", renderCalendar);
}
if (calShowPast) {
  calShowPast.addEventListener("change", renderCalendar);
}

closeModalBtn.addEventListener("click", () => {
  if (charModal && charModal.open) charModal.close();
});

charModal.addEventListener("click", (event) => {
  if (event.target === charModal) {
    charModal.close();
  }
});

modalPartyBtn.addEventListener("click", () => {
  if (activeModalCharKey) {
    togglePartyMember(activeModalCharKey);
  }
});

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

setActiveTab(activeTab);
applyStaticTranslations();
loadNotices();
loadCharacters();
loadEvents();
