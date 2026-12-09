const wallOfFameGrid = document.getElementById("wallOfFameGrid");
const calendarList = document.getElementById("calendarList");
const calendarEmpty = document.getElementById("calendarEmpty");
const calCategoryFilter = document.getElementById("calCategoryFilter");
const calShowPast = document.getElementById("calShowPast");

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
const modalIdentityMeta = document.getElementById("modalIdentityMeta");
const modalSchedule = document.getElementById("modalSchedule");
const modalReadiness = document.getElementById("modalReadiness");
const modalLocation = document.getElementById("modalLocation");
const modalNotes = document.getElementById("modalNotes");
const modalBioBlock = document.getElementById("modalBioBlock");
const modalBio = document.getElementById("modalBio");
const modalSkillsBlock = document.getElementById("modalSkillsBlock");
const modalSkillsText = document.getElementById("modalSkillsText");
const modalGearBlock = document.getElementById("modalGearBlock");
const modalGearText = document.getElementById("modalGearText");
const modalProgressionBlock = document.getElementById("modalProgressionBlock");
const modalProgressionText = document.getElementById("modalProgressionText");
const modalRawBlock = document.getElementById("modalRawBlock");
const modalRawPre = document.getElementById("modalRawPre");
const modalPartyBtn = document.getElementById("modalPartyBtn");

const wowsimsInput = document.getElementById("wowsimsInput");
const parseWoWSimsBtn = document.getElementById("parseWoWSimsBtn");
const wowsimsStatus = document.getElementById("wowsimsStatus");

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

const mapPinsLayer = document.getElementById("mapPinsLayer");
const mapSummary = document.getElementById("mapSummary");
const mapSelectedTitle = document.getElementById("mapSelectedTitle");
const mapSelectedMeta = document.getElementById("mapSelectedMeta");
const mapSelectedNotes = document.getElementById("mapSelectedNotes");
const mapOpenModalBtn = document.getElementById("mapOpenModalBtn");

const playerFilter = document.getElementById("playerFilter");

const playerModal = document.getElementById("playerModal");
const closePlayerModalBtn = document.getElementById("closePlayerModalBtn");
const playerModalInitials = document.getElementById("playerModalInitials");
const playerModalName = document.getElementById("playerModalName");
const playerModalSummary = document.getElementById("playerModalSummary");
const playerModalRoles = document.getElementById("playerModalRoles");
const playerModalProfs = document.getElementById("playerModalProfs");
const playerModalSchedule = document.getElementById("playerModalSchedule");
const playerModalBioBlock = document.getElementById("playerModalBioBlock");
const playerModalBio = document.getElementById("playerModalBio");
const playerModalChars = document.getElementById("playerModalChars");
const playerFilterBtn = document.getElementById("playerFilterBtn");
const playerCopyBtn = document.getElementById("playerCopyBtn");
const playerCopyStatus = document.getElementById("playerCopyStatus");

let activeModalPlayer = null;
let activeModalCharKey = null;
let selectedMapChar = null;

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

function syncModalPartyButton() {
  if (!activeModalCharKey || !modalPartyBtn) return;
  const isInParty = partyMembers.includes(activeModalCharKey);
  modalPartyBtn.textContent = isInParty ? t("inParty") : t("addToParty");
  modalPartyBtn.classList.toggle("active", isInParty);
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
      ? `Bags ${readiness.bags.free}/${readiness.bags.total}`
      : "";
  const readyParts = [hearthText ? `Hearth: ${hearthText}` : "", goldText, bagText].filter(Boolean);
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

function renderWallOfFame() {
  if (!wallOfFameGrid) return;
  wallOfFameGrid.innerHTML = "";

  for (const cls of CLASS_DATA) {
    const matching = characters.filter((c) => canonicalClass(c.class) === cls.canonical);
    const highestLvl = matching.reduce((max, c) => Math.max(max, Number(c.level) || 0), 0);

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
      if (classFilter) classFilter.value = cls.canonical;
      renderRoster();
      setActiveTab("roster");
    });

    wallOfFameGrid.appendChild(card);
  }
}

function renderCalendar() {
  if (!calendarList || !calendarEmpty) return;
  calendarList.innerHTML = "";

  if (eventLoadFailed) {
    calendarEmpty.textContent = t("calLoadError");
    calendarEmpty.classList.remove("hidden");
    return;
  }

  if (!Array.isArray(events) || events.length === 0) {
    calendarEmpty.textContent = t("calEmpty");
    calendarEmpty.classList.remove("hidden");
    return;
  }

  const selectedCat = calCategoryFilter?.value || "ALL";
  const includePast = Boolean(calShowPast?.checked);
  const todayIso = new Date().toISOString().slice(0, 10);

  const filtered = [...events]
    .filter((ev) => {
      const catMatch = selectedCat === "ALL" || String(ev.category || "").toLowerCase() === selectedCat.toLowerCase();
      const dateStr = String(ev.date || "");
      const pastMatch = includePast || !dateStr || dateStr >= todayIso;
      return catMatch && pastMatch;
    })
    .sort((a, b) => String(a.date || "").localeCompare(String(b.date || "")));

  if (filtered.length === 0) {
    calendarEmpty.textContent = t("calEmpty");
    calendarEmpty.classList.remove("hidden");
    return;
  }

  calendarEmpty.classList.add("hidden");

  for (const ev of filtered) {
    const card = document.createElement("article");
    card.className = "event-card";
    const titleText = localizedText(ev.title) || "Event";
    const detailsText = localizedText(ev.details) || "";
    const metaParts = [ev.date, ev.time, ev.category, ev.host ? `${t("calHostedBy")}: ${ev.host}` : ""].filter(Boolean);

    card.innerHTML = `
      <div class="event-top">${escapeHtml(metaParts.join(" · "))}</div>
      <h3 class="event-title">${escapeHtml(titleText)}</h3>
      <p class="notes">${escapeHtml(detailsText)}</p>
    `;
    calendarList.appendChild(card);
  }
}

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
    if (mapSelectedTitle) mapSelectedTitle.textContent = t("mapSelectPrompt");
    if (mapSelectedMeta) mapSelectedMeta.textContent = "";
    if (mapSelectedNotes) mapSelectedNotes.textContent = "";
    mapOpenModalBtn?.classList.add("hidden");
    renderMapPins();
    return;
  }

  const loc = char.location || {};
  const placeLabel = [localizedText(loc.zone), localizedText(loc.subzone), loc.coords].filter(Boolean).join(" · ");

  if (mapSelectedTitle) mapSelectedTitle.textContent = `${char.name} (${t("lvlPrefix")} ${char.level})`;
  if (mapSelectedMeta) {
    mapSelectedMeta.textContent = [translateClass(char.class), char.player || t("defaultPlayer"), placeLabel]
      .filter(Boolean)
      .join(" · ");
  }
  if (mapSelectedNotes) mapSelectedNotes.textContent = localizedText(char.notes) || "";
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

function buildNotesField(enText, frText) {
  const en = enText.trim();
  const fr = frText.trim();
  if (en && fr && en !== fr) return { en, fr };
  return fr || en || "";
}

function parseProfessionsInput(raw) {
  return String(raw || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function generateCharacterSnippet() {
  if (!jsonOutput) return;
  const entry = {
    player: (genPlayer?.value || "").trim(),
    name: (genName?.value || "").trim(),
    class: genClass?.value || "Warrior",
    spec: (genSpec?.value || "").trim(),
    level: Number(genLevel?.value) || 1,
    role: genRole?.value || "DPS",
    status: genStatus?.value || "Leveling",
    professions: parseProfessionsInput(genProfessions?.value || ""),
    notes: buildNotesField(genNotesEn?.value || "", genNotesFr?.value || "")
  };

  jsonOutput.innerHTML = `<code>${escapeHtml(JSON.stringify(entry, null, 2))}</code>`;
  if (copyStatus) copyStatus.textContent = "";
}

function generateNoticeSnippet() {
  if (!noticeJsonOutput) return;
  const entry = {
    author: (genNoticeAuthor?.value || "").trim() || t("defaultAuthor"),
    tag: buildNotesField(genNoticeTagEn?.value || "", genNoticeTagFr?.value || "") || t("defaultTag"),
    message: buildNotesField(genNoticeMessageEn?.value || "", genNoticeMessageFr?.value || ""),
    posted: buildNotesField(genNoticePostedEn?.value || "", genNoticePostedFr?.value || "")
  };

  noticeJsonOutput.innerHTML = `<code>${escapeHtml(JSON.stringify(entry, null, 2))}</code>`;
  if (copyNoticeStatus) copyNoticeStatus.textContent = "";
}

function generateEventSnippet() {
  if (!eventJsonOutput) return;
  const slugBase = (genEventTitleEn?.value || genEventTitleFr?.value || "event")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 24);
  const datePart = (genEventDate?.value || "date").trim();
  const entry = {
    id: `${datePart}-${slugBase || "event"}`,
    date: datePart,
    time: (genEventTime?.value || "").trim(),
    category: genEventCategory?.value || "Dungeon",
    host: (genEventHost?.value || "").trim() || t("defaultAuthor"),
    title: buildNotesField(genEventTitleEn?.value || "", genEventTitleFr?.value || ""),
    details: buildNotesField(genEventDetailsEn?.value || "", genEventDetailsFr?.value || "")
  };

  eventJsonOutput.innerHTML = `<code>${escapeHtml(JSON.stringify(entry, null, 2))}</code>`;
  if (copyEventStatus) copyEventStatus.textContent = "";
}
