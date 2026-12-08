const rosterGrid = document.getElementById("rosterGrid");
const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const emptyState = document.getElementById("emptyState");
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
    searchPlaceholder: "Search character, friend, class, spec, or notes...",
    searchAria: "Search characters",
    roleAria: "Filter by role",
    roleAll: "All Roles",
    roleTank: "Tank",
    roleHealer: "Healer",
    roleDps: "DPS",
    noticeEyebrow: "Taproom Bulletin",
    noticeTitle: "Notice Board",
    noticeEmpty: "No notices pinned right now.",
    rosterEmpty: "No characters pinned to the board match that filter.",
    lvlPrefix: "Lvl",
    defaultTag: "Notice",
    defaultAuthor: "Anonymous",
    loadRosterError: "Could not load character roster.",
    loadNoticeError: "Could not load notice board.",
    genEyebrow: "Roster Helper",
    genTitle: "Add Character JSON",
    genHint: "Fill out a character and copy the JSON snippet into characters.json on GitHub.",
    labelPlayer: "Friend / Player",
    labelName: "Character Name",
    labelClass: "Class",
    labelSpec: "Spec",
    labelLevel: "Level",
    labelRole: "Role",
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
    searchPlaceholder: "Rechercher un perso, un ami, une classe, une spé ou des notes...",
    searchAria: "Rechercher des personnages",
    roleAria: "Filtrer par rôle",
    roleAll: "Tous les rôles",
    roleTank: "Tank",
    roleHealer: "Soigneur",
    roleDps: "DPS",
    noticeEyebrow: "Tableau de la taverne",
    noticeTitle: "Tableau d'affichage",
    noticeEmpty: "Aucune annonce épinglée pour le moment.",
    rosterEmpty: "Aucun personnage sur le tableau ne correspond à ce filtre.",
    lvlPrefix: "Niv.",
    defaultTag: "Annonce",
    defaultAuthor: "Anonyme",
    loadRosterError: "Impossible de charger l'effectif.",
    loadNoticeError: "Impossible de charger le tableau d'affichage.",
    enEyebrow: "Outil d'effectif",
    genTitle: "Générer le JSON d'un perso",
    genHint: "Remplis la fiche puis copie le JSON dans characters.json sur GitHub.",
    labelPlayer: "Ami / Joueur",
    labelName: "Nom du personnage",
    labelClass: "Classe",
    labelSpec: "Spécialisation",
    labelLevel: "Niveau",
    labelRole: "Rôle",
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

const CLASS_TRANSLATIONS = [
  { en: "Warrior", fr: "Guerrier" },
  { en: "Paladin", fr: "Paladin" },
  { en: "Hunter", fr: "Chasseur" },
  { en: "Rogue", fr: "Voleur" },
  { en: "Priest", fr: "Prêtre" },
  { en: "Warlock", fr: "Démoniste" },
  { en: "Mage", fr: "Mage" },
  { en: "Shaman", fr: "Chaman" },
  { en: "Druid", fr: "Druide" },
  { en: "Death Knight", fr: "Chevalier de la mort" }
];

const ROLE_TRANSLATIONS = [
  { canonical: "Tank", en: "Tank", fr: "Tank" },
  { canonical: "Healer", en: "Healer", fr: "Soigneur" },
  { canonical: "DPS", en: "DPS", fr: "DPS" }
];

// Default to French ("fr") on first visit unless a saved choice exists
const savedLang = localStorage.getItem("hh_lang");
let currentLang = savedLang === "en" || savedLang === "fr" ? savedLang : "fr";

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

function translateClass(classValue) {
  if (!classValue) return "";
  if (typeof classValue === "object") return localizedText(classValue);

  const normalized = String(classValue).trim().toLowerCase();
  const match = CLASS_TRANSLATIONS.find(
    (entry) => entry.en.toLowerCase() === normalized || entry.fr.toLowerCase() === normalized
  );
  return match ? match[currentLang] : String(classValue);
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
}

function setLanguage(lang) {
  currentLang = lang === "en" ? "en" : "fr";
  localStorage.setItem("hh_lang", currentLang);
  applyStaticTranslations();
  renderNotices();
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

function renderRoster() {
  if (rosterLoadFailed) {
    rosterGrid.innerHTML = "";
    emptyState.textContent = t("loadRosterError");
    emptyState.classList.remove("hidden");
    return;
  }

  const query = searchInput.value.trim().toLowerCase();
  const selectedRole = roleFilter.value;

  const filtered = characters.filter((char) => {
    const charRoleCanonical = canonicalRole(char.role);
    const matchesRole = selectedRole === "ALL" || charRoleCanonical === selectedRole;

    const classDisplay = translateClass(char.class);
    const roleDisplay = translateRole(char.role);
    const specText = localizedText(char.spec);
    const notesText = localizedText(char.notes);

    const haystack = [
      char.player,
      char.name,
      typeof char.class === "string" ? char.class : "",
      classDisplay,
      specText,
      typeof char.role === "string" ? char.role : "",
      roleDisplay,
      notesText
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery = !query || haystack.includes(query);
    return matchesRole && matchesQuery;
  });

  rosterGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.textContent = t("rosterEmpty");
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  for (const char of filtered) {
    const card = document.createElement("article");
    card.className = "card";
    const classLabel = translateClass(char.class);
    const specLabel = localizedText(char.spec);
    const roleLabel = translateRole(char.role);
    const notesLabel = localizedText(char.notes);

    card.innerHTML = `
      <div class="card-top">
        <h2 class="char-name">${escapeHtml(char.name)}</h2>
        <span class="level">${escapeHtml(t("lvlPrefix"))} ${escapeHtml(String(char.level))}</span>
      </div>
      <p class="meta">${escapeHtml(classLabel)}${specLabel ? ` (${escapeHtml(specLabel)})` : ""} · <strong>${escapeHtml(char.player)}</strong></p>
      <span class="badge">${escapeHtml(roleLabel)}</span>
      <p class="notes">${escapeHtml(notesLabel)}</p>
    `;
    rosterGrid.appendChild(card);
  }
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildNotesField(enText, frText) {
  const en = enText.trim();
  const fr = frText.trim();
  if (en && fr && en !== fr) {
    return { en, fr };
  }
  return fr || en || "";
}

function generateCharacterSnippet() {
  const entry = {
    player: genPlayer.value.trim(),
    name: genName.value.trim(),
    class: genClass.value,
    spec: genSpec.value.trim(),
    level: Number(genLevel.value) || 1,
    role: genRole.value,
    notes: buildNotesField(genNotesEn.value, genNotesFr.value)
  };

  const formatted = JSON.stringify(entry, null, 2);
  jsonOutput.innerHTML = `<code>${escapeHtml(formatted)}</code>`;
  copyStatus.textContent = "";
}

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

langEnBtn.addEventListener("click", () => setLanguage("en"));
langFrBtn.addEventListener("click", () => setLanguage("fr"));
searchInput.addEventListener("input", renderRoster);
roleFilter.addEventListener("change", renderRoster);

applyStaticTranslations();
loadNotices();
loadCharacters();
