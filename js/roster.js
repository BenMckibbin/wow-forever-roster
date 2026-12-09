const rosterGrid = document.getElementById("rosterGrid");
const partyCandidatesGrid = document.getElementById("partyCandidatesGrid");
const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const classFilter = document.getElementById("classFilter");
const professionFilter = document.getElementById("professionFilter");
const playerFilter = document.getElementById("playerFilter");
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

const playerModal = document.getElementById("playerModal");
const playerModalInitials = document.getElementById("playerModalInitials");
const playerModalName = document.getElementById("playerModalName");
const playerModalSummary = document.getElementById("playerModalSummary");
const playerModalRoles = document.getElementById("playerModalRoles");
const playerModalProfs = document.getElementById("playerModalProfs");
const playerModalSchedule = document.getElementById("playerModalSchedule");
const playerModalBioBlock = document.getElementById("playerModalBioBlock");
const playerModalBio = document.getElementById("playerModalBio");
const playerModalChars = document.getElementById("playerModalChars");
const playerCopyStatus = document.getElementById("playerCopyStatus");

let groupByFriend = false;
let specialIndex = 0;
let partyMembers = [];
let activeModalPlayer = null;

function getPlayerCharacters(playerName) {
  const target = String(playerName || "").trim();
  const list = characters.filter(
    (c) => (c.player || t("defaultPlayer")).trim() === target
  );

  return [...list].sort((a, b) => {
    const aMain =
      String(a.mainOrAlt || a.identity?.mainOrAlt || "").toLowerCase() === "main" ? 1 : 0;
    const bMain =
      String(b.mainOrAlt || b.identity?.mainOrAlt || "").toLowerCase() === "main" ? 1 : 0;
    if (bMain !== aMain) return bMain - aMain;
    return (Number(b.level) || 0) - (Number(a.level) || 0);
  });
}

function populatePlayerFilter() {
  if (!playerFilter) return;
  const previous = playerFilter.value || "ALL";

  const names = Array.from(
    new Set(
      characters
        .map((c) => (c.player || t("defaultPlayer")).trim())
        .filter(Boolean)
    )
  ).sort((a, b) => a.localeCompare(b, currentLang));

  playerFilter.innerHTML = `<option value="ALL">${escapeHtml(t("playerAll"))}</option>`;
  for (const name of names) {
    const opt = document.createElement("option");
    opt.value = name;
    opt.textContent = name;
    playerFilter.appendChild(opt);
  }

  playerFilter.value = names.includes(previous) ? previous : "ALL";
}

function openPlayerModal(playerName) {
  if (!playerModal || typeof playerModal.showModal !== "function") return;
  const owner = (playerName || t("defaultPlayer")).trim();
  activeModalPlayer = owner;
  if (playerCopyStatus) playerCopyStatus.textContent = "";

  const pChars = getPlayerCharacters(owner);
  const mainChar =
    pChars.find(
      (c) => String(c.mainOrAlt || c.identity?.mainOrAlt || "").toLowerCase() === "main"
    ) || pChars[0];

  const initials =
    owner
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0] || "")
      .join("")
      .toUpperCase() || "?";

  if (playerModalInitials) playerModalInitials.textContent = initials;
  if (playerModalName) playerModalName.textContent = owner;

  if (playerModalSummary) {
    const mainLabel = mainChar
      ? `${mainChar.name} (${t("lvlPrefix")} ${mainChar.level} ${translateClass(mainChar.class)})`
      : "—";
    playerModalSummary.textContent = `${pChars.length} ${t("playerCharCount")} · ${t("playerMainCount")}: ${mainLabel}`;
  }

  const roleSet = new Map();
  const profSet = new Map();
  let scheduleText = "";
  let bioText = "";

  for (const c of pChars) {
    const rCanon = canonicalRole(c.role);
    if (rCanon && !roleSet.has(rCanon)) {
      roleSet.set(rCanon, translateRole(c.role));
    }

    for (const p of getCharacterProfessions(c)) {
      if (!profSet.has(p.canonical)) {
        profSet.set(p.canonical, p.label);
      }
    }

    if (!scheduleText && (c.playSchedule || c.tavern?.playSchedule)) {
      scheduleText = localizedText(c.playSchedule || c.tavern?.playSchedule);
    }

    if (!bioText && (c.bio || c.tavern?.bio)) {
      bioText = localizedText(c.bio || c.tavern?.bio);
    }
  }

  if (playerModalRoles) {
    playerModalRoles.innerHTML =
      roleSet.size > 0
        ? Array.from(roleSet.values())
            .map((r) => `<span class="badge">${escapeHtml(r)}</span>`)
            .join("")
        : `<span class="muted">${escapeHtml(t("notSpecified"))}</span>`;
  }

  if (playerModalProfs) {
    playerModalProfs.innerHTML =
      profSet.size > 0
        ? Array.from(profSet.values())
            .map((p) => `<span class="prof-chip">${escapeHtml(p)}</span>`)
            .join("")
        : `<span class="muted">${escapeHtml(t("notSpecified"))}</span>`;
  }

  if (playerModalSchedule) {
    playerModalSchedule.textContent = scheduleText || t("notSpecified");
  }

  if (playerModalBioBlock && playerModalBio) {
    if (bioText) {
      playerModalBio.textContent = bioText;
      playerModalBioBlock.classList.remove("hidden");
    } else {
      playerModalBio.textContent = "";
      playerModalBioBlock.classList.add("hidden");
    }
  }

  if (playerModalChars) {
    playerModalChars.innerHTML = "";
    for (const c of pChars) {
      const row = document.createElement("div");
      row.className = "player-char-row";
      const isMain =
        String(c.mainOrAlt || c.identity?.mainOrAlt || "").toLowerCase() === "main";

      row.innerHTML = `
        <div>
          <strong style="color: ${escapeHtml(classColor(c.class))}">${escapeHtml(c.name)}</strong>
          <span class="muted"> · ${escapeHtml(t("lvlPrefix"))} ${escapeHtml(String(c.level))} ${escapeHtml(translateClass(c.class))} (${escapeHtml(translateRole(c.role))})</span>
        </div>
        ${
          isMain
            ? `<span class="player-char-main-tag">${escapeHtml(t("typeMain"))}</span>`
            : `<span class="muted">${escapeHtml(t("typeAlt"))}</span>`
        }
      `;
      playerModalChars.appendChild(row);
    }
  }

  playerModal.showModal();
}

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
  const playerLabel = (char.player || t("defaultPlayer")).trim();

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
    <p class="meta">${escapeHtml(classLabel)}${specLabel ? ` (${escapeHtml(specLabel)})` : ""} · <button type="button" class="player-link" data-player-name="${escapeHtml(playerLabel)}">${escapeHtml(playerLabel)}</button></p>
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

  const playerBtn = card.querySelector("[data-player-name]");
  if (playerBtn) {
    playerBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      openPlayerModal(playerBtn.dataset.playerName);
    });
  }

  const btn = card.querySelector("[data-party-key]");
  if (btn) {
    btn.addEventListener("click", (event) => {
      event.stopPropagation();
      togglePartyMember(key);
    });
  }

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
  const selectedPlayer = playerFilter?.value || "ALL";

  const filtered = characters.filter((char) => {
    const charRoleCanonical = canonicalRole(char.role);
    const charClassCanonical = canonicalClass(char.class);
    const charProfs = getCharacterProfessions(char);
    const charPlayer = (char.player || t("defaultPlayer")).trim();

    const matchesRole = selectedRole === "ALL" || charRoleCanonical === selectedRole;
    const matchesClass = selectedClass === "ALL" || charClassCanonical === selectedClass;
    const matchesProf =
      selectedProf === "ALL" ||
      charProfs.some((p) => p.canonical.toLowerCase() === selectedProf.toLowerCase());
    const matchesPlayer = selectedPlayer === "ALL" || charPlayer === selectedPlayer;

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
    return matchesRole && matchesClass && matchesProf && matchesPlayer && matchesQuery;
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
    const owner = (char.player || t("defaultPlayer")).trim();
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
