const VALID_TABS = ["roster", "party", "wall", "calendar", "helpers", "map"];
const savedTab = localStorage.getItem("hh_tab");
let activeTab = VALID_TABS.includes(savedTab) ? savedTab : "roster";

const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
const tabPanels = {
  roster: document.getElementById("panelRoster"),
  party: document.getElementById("panelParty"),
  wall: document.getElementById("panelWall"),
  calendar: document.getElementById("panelCalendar"),
  helpers: document.getElementById("panelHelpers"),
  map: document.getElementById("panelMap")
};

const closePlayerModalBtn = document.getElementById("closePlayerModalBtn");
const playerFilterBtn = document.getElementById("playerFilterBtn");
const playerCopyBtn = document.getElementById("playerCopyBtn");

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

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => setActiveTab(btn.dataset.tab));
});

document.getElementById("langEn")?.addEventListener("click", () => setLanguage("en"));
document.getElementById("langFr")?.addEventListener("click", () => setLanguage("fr"));

searchInput?.addEventListener("input", renderRoster);
roleFilter?.addEventListener("change", renderRoster);
classFilter?.addEventListener("change", renderRoster);
professionFilter?.addEventListener("change", renderRoster);
playerFilter?.addEventListener("change", renderRoster);
sortSelect?.addEventListener("change", renderRoster);
viewGridBtn?.addEventListener("click", () => setViewMode(false));
viewGroupBtn?.addEventListener("click", () => setViewMode(true));

calCategoryFilter?.addEventListener("change", renderCalendar);
calShowPast?.addEventListener("change", renderCalendar);

parseWoWSimsBtn?.addEventListener("click", () => {
  const raw = (wowsimsInput?.value || "").trim();
  if (!raw) {
    if (wowsimsStatus) {
      wowsimsStatus.textContent = currentLang === "fr" ? "Colle d'abord un JSON WoWSims." : "Paste a WoWSims JSON snippet first.";
    }
    return;
  }

  try {
    const parsed = JSON.parse(raw);
    const obj = Array.isArray(parsed) ? parsed[0] || {} : parsed.character || parsed.player || parsed;
    const matchedClass = canonicalClass(obj.class || parsed.class || "Warrior") || "Warrior";
    const lvl = Number(obj.level ?? parsed.level ?? 1) || 1;
    const nameVal = String(obj.name || parsed.name || "").trim();
    const specVal =
      typeof obj.spec === "string"
        ? obj.spec
        : obj.spec?.name || (typeof obj.talents === "string" ? obj.talents : "");

    if (nameVal && genName) genName.value = nameVal;
    if (genClass) genClass.value = matchedClass;
    if (genSpec) genSpec.value = String(specVal || "").trim();
    if (genLevel) genLevel.value = String(lvl);
    if (genRole) {
      const c = matchedClass.toLowerCase();
      genRole.value = c === "warrior" || c === "paladin" || c === "druid" ? "Tank" : c === "priest" || c === "shaman" ? "Healer" : "DPS";
    }
    if (genPlayer && !genPlayer.value.trim()) {
      genPlayer.value = t("defaultPlayer");
    }

    generateCharacterSnippet();
    if (wowsimsStatus) {
      wowsimsStatus.textContent = currentLang === "fr" ? "Données WoWSims importées." : "WoWSims data loaded.";
    }
  } catch (err) {
    console.error(err);
    if (wowsimsStatus) {
      wowsimsStatus.textContent = currentLang === "fr" ? "JSON invalide." : "Invalid JSON.";
    }
  }
});

mapOpenModalBtn?.addEventListener("click", () => {
  if (selectedMapChar) openCharacterModal(selectedMapChar);
});

closeModalBtn?.addEventListener("click", () => {
  if (charModal && charModal.open) charModal.close();
});

charModal?.addEventListener("click", (event) => {
  if (event.target === charModal) charModal.close();
});

modalPartyBtn?.addEventListener("click", () => {
  if (activeModalCharKey) togglePartyMember(activeModalCharKey);
});

closePlayerModalBtn?.addEventListener("click", () => {
  if (playerModal && playerModal.open) playerModal.close();
});

playerModal?.addEventListener("click", (event) => {
  if (event.target === playerModal) playerModal.close();
});

playerFilterBtn?.addEventListener("click", () => {
  if (!activeModalPlayer || !playerFilter) return;
  playerFilter.value = activeModalPlayer;
  renderRoster();
  if (playerModal.open) playerModal.close();
});

playerCopyBtn?.addEventListener("click", async () => {
  if (!activeModalPlayer) return;
  const pChars = getPlayerCharacters(activeModalPlayer);
  const lines = pChars.map(
    (c) =>
      `- ${c.name} (${t("lvlPrefix")} ${c.level} ${translateClass(c.class)} / ${translateRole(c.role)})`
  );
  const summaryText = `${activeModalPlayer}:\n${lines.join("\n")}`;

  try {
    await navigator.clipboard.writeText(summaryText);
    if (playerCopyStatus) playerCopyStatus.textContent = t("copiedMsg");
  } catch (err) {
    console.error(err);
    if (playerCopyStatus) playerCopyStatus.textContent = t("copyFailMsg");
  }
});

document.getElementById("nextSpecialBtn")?.addEventListener("click", () => {
  specialIndex += 1;
  renderSpecial();
});

document.getElementById("clearPartyBtn")?.addEventListener("click", () => {
  partyMembers = [];
  renderPartyBuilder();
  renderRoster();
});

charGeneratorForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  generateCharacterSnippet();
});

copyJsonBtn?.addEventListener("click", async () => {
  const text = (jsonOutput?.textContent || "").trim();
  if (!text || text === "{}") generateCharacterSnippet();
  try {
    await navigator.clipboard.writeText((jsonOutput?.textContent || "").trim());
    if (copyStatus) copyStatus.textContent = t("copiedMsg");
  } catch (err) {
    console.error(err);
    if (copyStatus) copyStatus.textContent = t("copyFailMsg");
  }
});

noticeGeneratorForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  generateNoticeSnippet();
});

copyNoticeJsonBtn?.addEventListener("click", async () => {
  const text = (noticeJsonOutput?.textContent || "").trim();
  if (!text || text === "{}") generateNoticeSnippet();
  try {
    await navigator.clipboard.writeText((noticeJsonOutput?.textContent || "").trim());
    if (copyNoticeStatus) copyNoticeStatus.textContent = t("copiedMsg");
  } catch (err) {
    console.error(err);
    if (copyNoticeStatus) copyNoticeStatus.textContent = t("copyFailMsg");
  }
});

eventGeneratorForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  generateEventSnippet();
});

copyEventJsonBtn?.addEventListener("click", async () => {
  const text = (eventJsonOutput?.textContent || "").trim();
  if (!text || text === "{}") generateEventSnippet();
  try {
    await navigator.clipboard.writeText((eventJsonOutput?.textContent || "").trim());
    if (copyEventStatus) copyEventStatus.textContent = t("copiedMsg");
  } catch (err) {
    console.error(err);
    if (copyEventStatus) copyEventStatus.textContent = t("copyFailMsg");
  }
});

setActiveTab(activeTab);
applyStaticTranslations();
loadNotices();
loadCharacters();
loadEvents();
