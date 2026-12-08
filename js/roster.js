const rosterGrid = document.getElementById("rosterGrid");
const partyCandidatesGrid = document.getElementById("partyCandidatesGrid");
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
const partySlotsEl = document.getElementById("partySlots");
const partyStatusEl = document.getElementById("partyStatus");
const noticeList = document.getElementById("noticeList");
const noticeEmpty = document.getElementById("noticeEmpty");

let groupByFriend = false;
let specialIndex = 0;
let partyMembers = [];

function renderSpecial() {
  if (!specialTitle || !specialDesc) return;
  const item = TAPROOM_SPECIALS[specialIndex % TAPROOM_SPECIALS.length];
  specialTitle.textContent = currentLang === "fr" ? item.frTitle : item.enTitle;
  specialDesc.textContent = currentLang === "fr" ? item.frDesc : item.enDesc;
}

function renderNotices() {
  if (!noticeList || !noticeEmpty) return;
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
  if (!rosterGrid || !emptyState) return;

  if (rosterLoadFailed) {
    rosterGrid.className = "grid";
    rosterGrid.innerHTML = "";
    emptyState.textContent = t("loadRosterError");
    emptyState.classList.remove("hidden");
    return;
  }

  const query = (searchInput?.value || "").trim().toLowerCase();
  const selectedRole = roleFilter?.value || "ALL";
  const selectedClass = classFilter?.value || "ALL";
  const selectedProf = professionFilter?.value || "ALL";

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

  const sorted = sortCharacters(filtered, sortSelect?.value || "levelDesc");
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
    if (!groupsMap.has(owner)) groupsMap.set(owner, []);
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

function renderPartyBuilder() {
  if (!partySlotsEl || !partyStatusEl || !partyCandidatesGrid) return;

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
    btn.addEventListener("click", () => togglePartyMember(btn.dataset.removeKey));
  });

  partyCandidatesGrid.innerHTML = "";
  for (const char of sortCharacters(characters, "levelDesc")) {
    partyCandidatesGrid.appendChild(buildCharacterCard(char));
  }
}

function togglePartyMember(key) {
  const exists = partyMembers.includes(key);
  if (exists) {
    partyMembers = partyMembers.filter((k) => k !== key);
  } else {
    if (partyMembers.length >= 5) {
      if (partyStatusEl) partyStatusEl.textContent = t("partyFullMsg");
      return;
    }
    partyMembers.push(key);
  }
  syncModalPartyButton();
  renderPartyBuilder();
  renderRoster();
}

function setViewMode(byFriend) {
  groupByFriend = Boolean(byFriend);
  viewGridBtn?.classList.toggle("active", !groupByFriend);
  viewGroupBtn?.classList.toggle("active", groupByFriend);
  renderRoster();
}
