const rosterGrid = document.getElementById("rosterGrid");
const searchInput = document.getElementById("searchInput");
const roleFilter = document.getElementById("roleFilter");
const emptyState = document.getElementById("emptyState");

let characters = [];

async function loadCharacters() {
  try {
    const response = await fetch("./characters.json");
    if (!response.ok) throw new Error("Failed to load characters.json");
    characters = await response.json();
    render();
  } catch (err) {
    emptyState.textContent = "Could not load character roster.";
    emptyState.classList.remove("hidden");
    console.error(err);
  }
}

const noticeList = document.getElementById("noticeList");
const noticeEmpty = document.getElementById("noticeEmpty");

let notices = [];

async function loadNotices() {
  try {
    const response = await fetch("./notices.json");
    if (!response.ok) throw new Error("Failed to load notices.json");
    notices = await response.json();
    renderNotices();
  } catch (err) {
    noticeEmpty.textContent = "Could not load notice board.";
    noticeEmpty.classList.remove("hidden");
    console.error(err);
  }
}

function renderNotices() {
  noticeList.innerHTML = "";

  if (!Array.isArray(notices) || notices.length === 0) {
    noticeEmpty.classList.remove("hidden");
    return;
  }

  noticeEmpty.classList.add("hidden");

  for (const notice of notices) {
    const item = document.createElement("article");
    item.className = "notice-card";
    item.innerHTML = `
      <div class="notice-top">
        <span class="notice-tag">${escapeHtml(notice.tag || "Notice")}</span>
        <span class="notice-meta">${escapeHtml(notice.author || "Anonymous")} · ${escapeHtml(notice.posted || "")}</span>
      </div>
      <p class="notice-text">${escapeHtml(notice.message || "")}</p>
    `;
    noticeList.appendChild(item);
  }
}

loadNotices();

function render() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedRole = roleFilter.value;

  const filtered = characters.filter((char) => {
    const matchesRole = selectedRole === "ALL" || char.role === selectedRole;
    const haystack = [
      char.player,
      char.name,
      char.class,
      char.spec,
      char.role,
      char.notes
    ]
      .join(" ")
      .toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    return matchesRole && matchesQuery;
  });

  rosterGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  for (const char of filtered) {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-top">
        <h2 class="char-name">${escapeHtml(char.name)}</h2>
        <span class="level">Lvl ${escapeHtml(String(char.level))}</span>
      </div>
      <p class="meta">${escapeHtml(char.class)} (${escapeHtml(char.spec)}) · <strong>${escapeHtml(char.player)}</strong></p>
      <span class="badge">${escapeHtml(char.role)}</span>
      <p class="notes">${escapeHtml(char.notes || "")}</p>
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

searchInput.addEventListener("input", render);
roleFilter.addEventListener("change", render);

loadCharacters();
