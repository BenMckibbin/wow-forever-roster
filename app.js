const rosterGrid = document.getElementById("rosterGrid");
const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const emptyState = document.getElementById("emptyState");
const noticeList = document.getElementById("noticeList");
const noticeEmpty = document.getElementById("noticeEmpty");
const langEnBtn = document.getElementById("langEn");
const langFrBtn = document.getElementById("langFr");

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
    loadNoticeError: "Could not load notice board."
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
    loadNoticeError: "Impossible de charger le tableau d'affichage."
  }
};

let currentLang = localStorage.getItem("hh_lang") === "fr" ? "fr" : "en";
let characters = [];
let notices = [];
let rosterLoadFailed = false;
let noticeLoadFailed = false;

function t(key) {
  return I18N[currentLang][key] ?? I18N.en[key] ?? key;
}

function localizedText(value) {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (typeof value === "object") {
    return value[currentLang] || value.en || value.fr || "";
  }
  return String(value);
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
  currentLang = lang === "fr" ? "fr" : "en";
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
    const matchesRole = selectedRole === "ALL" || char.role === selectedRole;
    const notesText = localizedText(char.notes);
    const specText = localizedText(char.spec);
    const haystack = [
      char.player,
      char.name,
      char.class,
      specText,
      char.role,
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
    const specLabel = localizedText(char.spec);
    const notesLabel = localizedText(char.notes);

    card.innerHTML = `
      <div class="card-top">
        <h2 class="char-name">${escapeHtml(char.name)}</h2>
        <span class="level">${escapeHtml(t("lvlPrefix"))} ${escapeHtml(String(char.level))}</span>
      </div>
      <p class="meta">${escapeHtml(char.class)}${specLabel ? ` (${escapeHtml(specLabel)})` : ""} · <strong>${escapeHtml(char.player)}</strong></p>
      <span class="badge">${escapeHtml(char.role)}</span>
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

langEnBtn.addEventListener("click", () => setLanguage("en"));
langFrBtn.addEventListener("click", () => setLanguage("fr"));
searchInput.addEventListener("input", renderRoster);
roleFilter.addEventListener("change", renderRoster);

applyStaticTranslations();
loadNotices();
loadCharacters();
