const STORAGE_KEY = "lyricnote_state_v8";
const SONGS_DATA_URL = "./songs-data.json";

const AUTH_RULES = {
  MAX_ADMINS: 3,
  RESET_COOLDOWN_MS: 5 * 60 * 1000,
  TEMP_PASSWORD_TTL_MS: 24 * 60 * 60 * 1000,
  SIGNUP_RATE_WINDOW_MS: 60 * 60 * 1000,
  SIGNUP_RATE_MAX: 3
};

const SHARE_CARD_THEMES = {
  midnight: { bgTop: "#1e293b", bgBottom: "#0f172a", accent: "#60a5fa", sub: "#94a3b8", text: "#f8fafc" },
  sunset: { bgTop: "#9d174d", bgBottom: "#1e1b4b", accent: "#fb7185", sub: "#fbcfe8", text: "#fff1f2" },
  emerald: { bgTop: "#065f46", bgBottom: "#0f172a", accent: "#34d399", sub: "#a7f3d0", text: "#ecfdf5" },
  vinyl: { bgTop: "#27272a", bgBottom: "#09090b", accent: "#f59e0b", sub: "#a1a1aa", text: "#fafafa" }
};

const DEFAULT_SONGS = [
  { id: "s_1798727695355", title: "Kesariya", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798727606852", title: "Hawayein", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798727510086", title: "Shayad", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798727344751", title: "Bol do naa zara", artist: "Armaan Malik", lyrics: "", notes: {} },
  { id: "s_1798727178793", title: "bol kaffara kya hoga", artist: "Neha Kakkar, Farhan Sabri", lyrics: "", notes: {} },
  { id: "s_1798725807934", title: "Dil galati kar baitha hai", artist: "Jubin Nautiyal", lyrics: "", notes: {} },
  { id: "s_1798725687899", title: "Dil sambhal ja zara", artist: "Mohd. Irfan, Arijit & Saim Bhat", lyrics: "", notes: {} },
  { id: "s_1798724471040", title: "Dil pe zakhm", artist: "Jubin Nautiyal", lyrics: "", notes: {} },
  { id: "s_1798724347642", title: "Charley Charley waal", artist: "Anushka Gautam", lyrics: "", notes: {} },
  { id: "s_1798723525932", title: "Sanson ki mala -  Qawwali", artist: "Ustad Nusrat Fateh Ali Khan", lyrics: "", notes: {} },
  { id: "s_1798721108139", title: "Sochta hu ki woh -  Qawali", artist: "Ustad Nusrat Fateh Ali Khan", lyrics: "", notes: {} },
  { id: "s_1798214532894", title: "Filhall", artist: "B. Praak", lyrics: "", notes: {} },
  { id: "s_1798212993740", title: "Bairan", artist: "Banjaare", lyrics: "", notes: {} },
  { id: "s_1798212916732", title: "Barsaat", artist: "Banjaare", lyrics: "", notes: {} },
  { id: "s_1798211120258", title: "Pal", artist: "Arijit Singh & Shreya Ghoshal", lyrics: "", notes: {} },
  { id: "s_1798211051152", title: "Khushi ke pal", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798210939040", title: "Ishq", artist: "Rauhan Malik & Faheem Abdullah", lyrics: "", notes: {} },
  { id: "s_1798210740296", title: "Dard dilon ke", artist: "Mohammed Irfan", lyrics: "", notes: {} },
  { id: "s_1798210527461", title: "Khamoshiyan", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798210185217", title: "Tu jaane na", artist: "Atif Aslam", lyrics: "", notes: {} },
  { id: "s_1798181593212", title: "Kaun tujhe yun pyar karega", artist: "Palak Muchhal", lyrics: "", notes: {} },
  { id: "s_1798180773696", title: "Tu hai kahan reply version", artist: "Shuddhi", lyrics: "", notes: {} },
  { id: "s_1798180663837", title: "Tu hai kahan", artist: "AUR", lyrics: "", notes: {} },
  { id: "s_1798180577082", title: "Kahani suno 2.0", artist: "Kaifi  Khalil", lyrics: "", notes: {} },
  { id: "s_1798180454179", title: "Sanson ki mala", artist: "Nusrat Fateh Ali Khan", lyrics: "", notes: {} },
  { id: "s_1798180336553", title: "Kaise hua", artist: "Vishal Mishra", lyrics: "", notes: {} },
  { id: "s_1798180094946", title: "Deewana Deewana", artist: "A. R. Rehman", lyrics: "", notes: {} },
  { id: "s_1798180001709", title: "Piya ghar aavenge", artist: "Kailash Kher", lyrics: "", notes: {} },
  { id: "s_1798179841623", title: "Janam janam", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798179572837", title: "Tum hi ho", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798179510376", title: "Teri deewani", artist: "Kailash Kher", lyrics: "", notes: {} },
  { id: "s_1798126902606", title: "Unke andaaz e karam", artist: "Madhur Sharma", lyrics: "", notes: {} },
  { id: "s_1798126708905", title: "Zihaal-e-miskin", artist: "Vishal Mishra & Shreya Ghoshal", lyrics: "", notes: {} },
  { id: "s_1798124481827", title: "Sitaare", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798124379510", title: "Ae dil hai mushkil", artist: "Arijit Singh", lyrics: "", notes: {} },
  { id: "s_1798124173951", title: "Hai katha sangram ki", artist: "Sanjay Wadnerkar", lyrics: "", notes: {} },
  { id: "s_1798122774418", title: "Wahi karn hu main", artist: "Ravan", lyrics: "", notes: {} },
  { id: "s_1798120719569", title: "Aaj bhi 2", artist: "Vishal Mishra", lyrics: "", notes: {} },
  { id: "s_1798120453201", title: "Aaj bhi", artist: "Vishal Mishra", lyrics: "", notes: {} },
  {
    id: "s1",
    title: "Khairiyat",
    artist: "Arijit Singh",
    lyrics: "",
    notes: {
      "Khairiyat pucho, kabhi to kaifiyat pucho": "Opening plea—asking not just how they are, but how they truly feel."
    }
  }
];

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyDNQWHkRb2nUsxOVA07v4EfREinSkqU4J0",
  authDomain: "lyricsnote-762dc.firebaseapp.com",
  databaseURL: "https://lyricsnote-762dc-default-rtdb.firebaseio.com",
  projectId: "lyricsnote-762dc",
  storageBucket: "lyricsnote-762dc.firebasestorage.app",
  messagingSenderId: "759283079506",
  appId: "1:759283079506:web:b99b3aa94f7d25eb6d428b"
};

let firebaseReady = false;
let firebaseAuthInstance = null;
let firebaseDbInstance = null;
let isSigningOutManually = false;
let popoverTimer = null;

function ensureFirebaseInit() {
  if (!window.firebase || !FIREBASE_CONFIG.databaseURL.startsWith("https://")) return false;
  if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
  firebaseAuthInstance = firebase.auth ? firebase.auth() : null;
  firebaseDbInstance = firebase.database ? firebase.database() : null;
  firebaseReady = true;
  return true;
}

function userKey(username = "") {
  return encodeURIComponent(String(username).trim().toLowerCase()).replace(/\./g, "%2E");
}

async function hashPassword(str) {
  if (window.crypto?.subtle) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, "0")).join("");
  }
  console.warn("crypto.subtle unavailable — using insecure fallback hash. Serve over HTTPS.");
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "fb_" + (h >>> 0).toString(16);
}

function defaultPermissions(role) {
  if (role === "main-admin") return { manageSongs: true, manageApprovals: true, manageAdmins: true };
  if (role === "admin") return { manageSongs: true, manageApprovals: false, manageAdmins: false };
  return { manageSongs: false, manageApprovals: false, manageAdmins: false };
}

function hasPermission(user, perm) {
  if (!user) return false;
  if (user.role === "main-admin") return true;
  return Boolean(user.permissions?.[perm]);
}

function canAddCoAdmin(users) {
  return users.filter(u => (u.role === "main-admin" || u.role === "admin") && !u.banned).length < AUTH_RULES.MAX_ADMINS;
}

function isExpired(ts, ttl = AUTH_RULES.TEMP_PASSWORD_TTL_MS) {
  return !ts || (Date.now() - ts) > ttl;
}

function canSubmitResetRequest(requests, username) {
  const now = Date.now();
  const norm = username.trim().toLowerCase();
  const active = requests.find(r =>
    r.username.toLowerCase() === norm && r.type === "reset" && r.status === "Pending" && !isExpired(r.createdAt)
  );
  if (active) return { ok: false, msg: "A reset request is already pending for this username." };
  const last = [...requests]
    .filter(r => r.username.toLowerCase() === norm && r.type === "reset")
    .sort((a, b) => b.createdAt - a.createdAt)[0];
  if (last && (now - last.createdAt) < AUTH_RULES.RESET_COOLDOWN_MS) {
    const mins = Math.ceil((AUTH_RULES.RESET_COOLDOWN_MS - (now - last.createdAt)) / 60000);
    return { ok: false, msg: `Please wait ${mins} min before sending another request.` };
  }
  return { ok: true };
}

function canSignupNow() {
  try {
    const key = "lyricnote_signup_times";
    const times = JSON.parse(localStorage.getItem(key) || "[]");
    const now = Date.now();
    const recent = times.filter(t => (now - t) < AUTH_RULES.SIGNUP_RATE_WINDOW_MS);
    if (recent.length >= AUTH_RULES.SIGNUP_RATE_MAX) return false;
    recent.push(now);
    localStorage.setItem(key, JSON.stringify(recent));
    return true;
  } catch {
    return true;
  }
}

function escapeHtml(s = "") {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function makeTicket() {
  return "TKT-" + Math.floor(1000 + Math.random() * 9000);
}

function clearLoginInputs() {
  const loginForm = document.getElementById("form-login");
  loginForm?.reset();
  const u = document.getElementById("login-username");
  const p = document.getElementById("login-password");
  if (u) u.value = "";
  if (p) p.value = "";
}

function randomPassword(len = 10) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let out = "";
  for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

let state = {
  songs: DEFAULT_SONGS,
  users: [
    {
      username: "admin",
      passwordHash: "240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9",
      role: "main-admin",
      permissions: { manageSongs: true, manageApprovals: true, manageAdmins: true },
      mustChangePassword: false
    },
    {
      username: "Akash",
      passwordHash: "a6eac1a0ae42d3e466b45dd4610e18decdb339b59bda075853ae0229fd4edc35",
      role: "admin",
      banned: false,
      permissions: { manageSongs: false, manageApprovals: true, manageAdmins: false },
      mustChangePassword: false
    },
    {
      username: "Yuvraj",
      passwordHash: "5b575afb206ccbfc1ba967adf989d6becda41dd64aa82efdd3b6a186bad396a6",
      role: "admin",
      banned: false,
      permissions: { manageSongs: true, manageApprovals: true, manageAdmins: false },
      mustChangePassword: false
    }
  ],
  requests: [],
  suggestions: [],
  favorites: [],
  logs: [
    { time: "12/31/2026, 8:04:55 PM", who: "admin", action: 'Added song "Kesariya"' },
    { time: "12/25/2026, 11:06:42 PM", who: "admin", action: 'Edited song "Filhall"' },
    { time: "12/25/2026, 9:47:11 PM", who: "admin", action: 'Promoted "Yuvraj" to co-admin' },
    { time: "12/25/2026, 9:47:07 PM", who: "admin", action: 'Promoted "Akash" to co-admin' }
  ],
  recentIds: [
    "s_1798214532894",
    "s_1798180577082",
    "s_1798210939040",
    "s_1798180454179",
    "s_1798181593212",
    "s_1798180663837"
  ],
  announcement: "",
  theme: "dark",
  bgPreset: "default",
  accent: "#60a5fa",
  sessionUser: null
};

let activeArtistFilter = null;
let currentSongId = null;
let dragSourceId = null;
let lineSelectMode = false;
let selectedLineIndices = [];
let activeShareTheme = "midnight";

// Filter + Sort (session-only)
let activeFilters = { annotated: false, pinned: false, hasLyrics: false };
let activeSort = "az";

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("saveState failed (quota/private mode):", e);
  }
}

async function syncPathToCloud(path, value) {
  if (!ensureFirebaseInit() || !firebaseDbInstance) return;
  try {
    await firebaseDbInstance.ref(path).set(value);
  } catch (err) {
    console.warn(`Cloud sync failed for ${path}:`, err?.message || err);
  }
}

function syncSongsToCloud() {
  const map = {};
  state.songs.forEach((s, idx) => { map[s.id] = { ...s, order: idx }; });
  return syncPathToCloud("songs", map);
}

function syncUsersToCloud() {
  const map = {};
  state.users.forEach(u => { map[userKey(u.username)] = u; });
  return syncPathToCloud("users", map);
}

function syncRequestsToCloud() { return syncPathToCloud("requests", state.requests); }
function syncSuggestionsToCloud() { return syncPathToCloud("suggestions", state.suggestions); }
function syncLogsToCloud() { return syncPathToCloud("logs", state.logs.slice(0, 80)); }

async function refreshUsersFromCloudOnce() {
  if (!ensureFirebaseInit() || !firebaseDbInstance) return;
  const snap = await firebaseDbInstance.ref("users").once("value").catch(() => null);
  const val = snap?.val();
  if (val && typeof val === "object") {
    state.users = Object.values(val);
    saveState();
  }
}

function addLog(action) {
  const who = state.sessionUser ? state.sessionUser.username : "system";
  state.logs.unshift({ time: new Date().toLocaleString(), who, action });
  state.logs = state.logs.slice(0, 80);
  syncLogsToCloud();
}

async function hydrateLyricsFromRepo() {
  try {
    const res = await fetch(SONGS_DATA_URL, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    const bundled = Array.isArray(data) ? data : data.songs;
    if (!Array.isArray(bundled) || !bundled.length) return;

    const byId = new Map(bundled.map(s => [s.id, s]));
    let changed = false;

    state.songs = state.songs.map(song => {
      const src = byId.get(song.id);
      if (!src) return song;
      const mergedLyrics = song.lyrics || src.lyrics || "";
      const mergedNotes = Object.keys(song.notes || {}).length ? song.notes : (src.notes || {});
      const notesChanged = JSON.stringify(mergedNotes) !== JSON.stringify(song.notes || {});
      if (mergedLyrics !== (song.lyrics || "") || notesChanged) changed = true;
      return {
        ...song,
        title: song.title || src.title,
        artist: song.artist || src.artist,
        lyrics: mergedLyrics,
        notes: mergedNotes
      };
    });

    bundled.forEach(src => {
      if (src?.id && !state.songs.some(s => s.id === src.id)) {
        state.songs.push({
          id: src.id,
          title: src.title || "Untitled",
          artist: src.artist || "Unknown",
          lyrics: src.lyrics || "",
          notes: src.notes || {}
        });
        changed = true;
      }
    });

    if (changed) saveState();
  } catch {}
}

async function initState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { state = { ...state, ...JSON.parse(saved) }; } catch {}
  }
  state.suggestions ??= [];
  state.favorites ??= [];
  state.requests ??= [];
  state.logs ??= [];
  if (!Array.isArray(state.songs) || !state.songs.length) state.songs = DEFAULT_SONGS;

  // Purane pending signup requests delete karo (Option C migration)
  const beforeCount = state.requests.length;
  state.requests = state.requests.filter(r => r.type !== "signup" || r.status !== "Pending");
  if (state.requests.length !== beforeCount) saveState();

  if (!state.users.length) {
    const pw = randomPassword(10);
    const hash = await hashPassword(pw);
    state.users.push({
      username: "admin",
      passwordHash: hash,
      role: "main-admin",
      banned: false,
      permissions: defaultPermissions("main-admin"),
      mustChangePassword: true,
      tempCreatedAt: Date.now()
    });
    saveState();
    await syncUsersToCloud();
    alert(`FIRST-TIME SETUP\n\nUsername: admin\nPassword: ${pw}\n\nSave this now — it will NOT be shown again. You will be forced to change it on first login.`);
  }

  await hydrateLyricsFromRepo();
  applyAppearance();
  renderAll();
  initFirebaseAuthBridge();
  initCloudLiveSync();
}

function applyAppearance() {
  document.body.classList.toggle("light-theme", state.theme === "light");
  document.documentElement.style.setProperty("--accent", state.accent);
  const bgs = {
    default: "",
    aurora: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    plum: "linear-gradient(135deg,#1a1025,#301934)",
    slate: "linear-gradient(135deg,#111827,#1f2937)"
  };
  document.body.style.background = bgs[state.bgPreset] || "";
}

function getCurrentUser() {
  if (!state.sessionUser) return null;
  const matchedLocal = state.users.find(
    x => x.username.toLowerCase() === String(state.sessionUser.username || "").toLowerCase()
  );
  if (matchedLocal?.banned) return null;
  if (state.sessionUser.uid) {
    const role = matchedLocal?.role || state.sessionUser.role || "user";
    return {
      username: matchedLocal?.username || state.sessionUser.username || state.sessionUser.email || "user",
      email: state.sessionUser.email || "",
      uid: state.sessionUser.uid,
      role,
      permissions: matchedLocal?.permissions || defaultPermissions(role),
      banned: false
    };
  }
  return matchedLocal || null;
}

function renderAll() {
  const user = getCurrentUser();
  const canSongs = hasPermission(user, "manageSongs");
  const canAdminConsole = user && (user.role === "main-admin" || hasPermission(user, "manageApprovals") || hasPermission(user, "manageAdmins"));

  document.getElementById("btn-auth").textContent = user ? `Logout (${user.username})` : "Login";
  document.getElementById("btn-add-song").classList.toggle("hidden", !canSongs);
  document.getElementById("btn-admin-panel").classList.toggle("hidden", !canAdminConsole);
  document.getElementById("btn-suggest")?.classList.toggle("hidden", !user);
  document.getElementById("btn-profile")?.classList.toggle("hidden", !user);

  const pendingReset = state.requests.filter(r => r.type === "reset" && r.status === "Pending" && !isExpired(r.createdAt)).length;
  const unreadSuggestions = state.suggestions.filter(s => s.status === "Pending").length;
  const totalBadge = pendingReset + unreadSuggestions;
  const badge = document.getElementById("inbox-badge");
  badge.textContent = totalBadge;
  badge.classList.toggle("hidden", totalBadge === 0);

  const sugBadge = document.getElementById("sug-badge");
  if (sugBadge) {
    sugBadge.textContent = unreadSuggestions;
    sugBadge.classList.toggle("hidden", unreadSuggestions === 0);
  }

  const banner = document.getElementById("announcement-banner");
  if (state.announcement) {
    document.getElementById("announcement-text").textContent = state.announcement;
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }

  const filterBar = document.getElementById("artist-filter-bar");
  if (activeArtistFilter) {
    document.getElementById("active-artist-name").textContent = activeArtistFilter;
    filterBar.classList.remove("hidden");
  } else {
    filterBar.classList.add("hidden");
  }

  syncFilterChipsUI();
  renderRecentStrip();
  renderSongList();
}

function syncFilterChipsUI() {
  const anyActive = activeFilters.annotated || activeFilters.pinned || activeFilters.hasLyrics;
  document.querySelectorAll(".filter-chip").forEach(chip => {
    const f = chip.dataset.filter;
    if (f === "all") chip.classList.toggle("active", !anyActive);
    else chip.classList.toggle("active", Boolean(activeFilters[f]));
  });
  const sortSel = document.getElementById("sort-select");
  if (sortSel) sortSel.value = activeSort;
}

function renderRecentStrip() {
  const sec = document.getElementById("recent-strip-section");
  const strip = document.getElementById("recent-strip");
  const items = state.recentIds.map(id => state.songs.find(s => s.id === id)).filter(Boolean).slice(0, 4);
  if (!items.length) { sec.classList.add("hidden"); return; }
  sec.classList.remove("hidden");
  strip.innerHTML = items.map(s => `<button class="recent-pill" data-open="${s.id}">${escapeHtml(s.title)}</button>`).join("");
  strip.querySelectorAll("[data-open]").forEach(btn => btn.onclick = () => openSong(btn.dataset.open));
}

function findSnippet(song, q) {
  if (!q) return "";
  const lines = (song.lyrics || "").split("\n");
  const matchedLine = lines.find(l => l.toLowerCase().includes(q));
  if (matchedLine) return `“${matchedLine}”`;
  const noteHit = Object.entries(song.notes || {}).find(([, n]) => n.toLowerCase().includes(q));
  return noteHit ? `Note: ${noteHit[1]}` : "";
}

function songTimestamp(id) {
  const m = String(id).match(/^s_(\d+)/);
  return m ? Number(m[1]) : 0;
}

function renderSongList() {
  const container = document.getElementById("song-list-container");
  const q = document.getElementById("search-input").value.trim().toLowerCase();

  let list = state.songs.filter(song => {
    if (activeArtistFilter && song.artist !== activeArtistFilter) return false;
    if (activeFilters.annotated && !Object.keys(song.notes || {}).length) return false;
    if (activeFilters.pinned && !state.favorites.includes(song.id)) return false;
    if (activeFilters.hasLyrics && !(song.lyrics || "").trim().length) return false;
    if (!q) return true;
    const noteText = Object.values(song.notes || {}).join(" ").toLowerCase();
    return song.title.toLowerCase().includes(q) ||
           song.artist.toLowerCase().includes(q) ||
           (song.lyrics || "").toLowerCase().includes(q) ||
           noteText.includes(q);
  });

  const sorters = {
    az: (a, b) => a.title.localeCompare(b.title),
    za: (a, b) => b.title.localeCompare(a.title),
    artist: (a, b) => a.artist.localeCompare(b.artist) || a.title.localeCompare(b.title),
    recent: (a, b) => songTimestamp(b.id) - songTimestamp(a.id)
  };
  list = [...list].sort(sorters[activeSort] || sorters.az);

  const countText = `${list.length} ${list.length === 1 ? "track" : "tracks"}`;

  if (!list.length) {
    container.innerHTML = `
      <div class="track-list-header"><span>Library</span><span>${countText}</span></div>
      <div class="song-list-frame">
        <div class="song-row" style="cursor:default; justify-content:center; color:var(--muted);">No tracks found</div>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="track-list-header"><span>Library</span><span>${countText}</span></div>
    <div class="song-list-frame" role="list">
      ${list.map(song => {
        const snippet = findSnippet(song, q);
        return `
        <div class="song-row" role="listitem" data-id="${song.id}" draggable="true" tabindex="0">
          <div class="song-meta-stack">
            <span class="song-title">${escapeHtml(song.title)}</span>
            <span class="song-artist" data-artist="${escapeHtml(song.artist)}" title="Filter by ${escapeHtml(song.artist)}">${escapeHtml(song.artist)}</span>
            ${snippet ? `<span class="search-snippet">${escapeHtml(snippet)}</span>` : ""}
          </div>
        </div>`;
      }).join("")}
    </div>`;

  const canReorder = hasPermission(getCurrentUser(), "manageSongs") && !q && !activeArtistFilter && activeSort === "az" && !activeFilters.annotated && !activeFilters.pinned && !activeFilters.hasLyrics;

  container.querySelectorAll(".song-row[data-id]").forEach(row => {
    row.addEventListener("click", (e) => {
      const artistEl = e.target.closest(".song-artist");
      if (artistEl) {
        e.stopPropagation();
        activeArtistFilter = artistEl.dataset.artist;
        renderAll();
        return;
      }
      openSong(row.dataset.id);
    });

    row.draggable = canReorder;
    row.addEventListener("dragstart", () => { dragSourceId = row.dataset.id; row.classList.add("dragging"); });
    row.addEventListener("dragend", () => row.classList.remove("dragging"));
    row.addEventListener("dragover", (e) => { if (canReorder) e.preventDefault(); });
    row.addEventListener("drop", () => {
      if (!canReorder || !dragSourceId || dragSourceId === row.dataset.id) return;
      const from = state.songs.findIndex(s => s.id === dragSourceId);
      const to = state.songs.findIndex(s => s.id === row.dataset.id);
      const [moved] = state.songs.splice(from, 1);
      state.songs.splice(to, 0, moved);
      addLog(`Reordered "${moved.title}"`);
      saveState();
      syncSongsToCloud();
      renderSongList();
    });
  });
}

function updateSelectionToolbar() {
  const toolbar = document.getElementById("selection-toolbar");
  const countEl = document.getElementById("selection-count");
  const btnMode = document.getElementById("btn-select-lines");
  const hintEl = document.getElementById("lyrics-hint");
  btnMode?.classList.toggle("active", lineSelectMode);
  toolbar?.classList.toggle("hidden", !lineSelectMode);
  if (countEl) countEl.textContent = `${selectedLineIndices.length} lines selected (max 4)`;
  if (hintEl) {
    hintEl.textContent = lineSelectMode
      ? "Selection mode active: click up to 4 lyric lines, then press Card from Selection."
      : "Click any line to copy it. Hover or click highlighted lines to read annotations.";
  }
}

function renderSongLyrics(song) {
  const lyricsEl = document.getElementById("view-song-lyrics");
  const popover = document.getElementById("note-popover");
  const rawLyrics = song.lyrics || "No lyrics loaded yet. Import your backup JSON or edit this track.";
  const lines = rawLyrics.split("\n");

  lyricsEl.innerHTML = lines.map((line, idx) => {
    const note = song.notes?.[line.trim()];
    const selected = selectedLineIndices.includes(idx) ? "selected-line" : "";
    if (note) {
      return `<div class="lyric-line annotated ${selected}" data-idx="${idx}" data-line="${escapeHtml(line)}" data-note="${escapeHtml(note)}">${escapeHtml(line)}</div>`;
    }
    return `<div class="lyric-line ${selected}" data-idx="${idx}" data-line="${escapeHtml(line)}">${escapeHtml(line) || "&nbsp;"}</div>`;
  }).join("");

  lyricsEl.querySelectorAll(".lyric-line").forEach(el => {
    const idx = Number(el.dataset.idx);
    const rawLine = (el.dataset.line || "").trim();

    el.addEventListener("mouseenter", (e) => {
      if (lineSelectMode || !el.dataset.note) return;
      popover.textContent = el.dataset.note;
      popover.style.left = Math.min(window.innerWidth - 300, e.clientX + 12) + "px";
      popover.style.top = (e.clientY + 12) + "px";
      popover.classList.remove("hidden");
    });
    el.addEventListener("mouseleave", () => popover.classList.add("hidden"));

    el.addEventListener("click", async (e) => {
      if (lineSelectMode) {
        if (!rawLine) return;
        if (selectedLineIndices.includes(idx)) {
          selectedLineIndices = selectedLineIndices.filter(i => i !== idx);
        } else {
          if (selectedLineIndices.length >= 4) {
            alert("You can select up to 4 lines for a share card.");
            return;
          }
          selectedLineIndices.push(idx);
          selectedLineIndices.sort((a, b) => a - b);
        }
        updateSelectionToolbar();
        renderSongLyrics(song);
        return;
      }

      if (rawLine) await navigator.clipboard?.writeText(rawLine).catch(() => {});
      const label = el.dataset.note ? `${el.dataset.note} • Copied line` : "Copied line";
      popover.textContent = label;
      popover.style.left = Math.min(window.innerWidth - 300, e.clientX) + "px";
      popover.style.top = (e.clientY + 14) + "px";
      popover.classList.remove("hidden");
      clearTimeout(popoverTimer);
      popoverTimer = setTimeout(() => popover.classList.add("hidden"), 1500);
    });
  });
}

function openSong(id) {
  const song = state.songs.find(s => s.id === id);
  if (!song) return;
  currentSongId = id;
  lineSelectMode = false;
  selectedLineIndices = [];
  updateSelectionToolbar();

  state.recentIds = [id, ...state.recentIds.filter(x => x !== id)].slice(0, 6);
  saveState();
  renderRecentStrip();

  document.getElementById("view-song-title").textContent = song.title;
  document.getElementById("view-song-artist").textContent = song.artist;

  const pinBtn = document.getElementById("btn-pin-song");
  if (pinBtn) pinBtn.textContent = state.favorites.includes(id) ? "Pinned" : "Pin";

  const canEdit = hasPermission(getCurrentUser(), "manageSongs");
  document.getElementById("btn-edit-song").classList.toggle("hidden", !canEdit);
  document.getElementById("btn-delete-song").classList.toggle("hidden", !canEdit);

  renderSongLyrics(song);
  openModal("modal-song-view");
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("hidden");
  if (id === "modal-auth") injectGoogleSignInButton(modal);
}

function closeAllModals() {
  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
  document.getElementById("note-popover").classList.add("hidden");
}

document.querySelectorAll(".close-modal").forEach(btn => btn.onclick = closeAllModals);

// Debounced search
let searchTimer = null;
document.getElementById("search-input").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderSongList, 150);
});

// Filter chips
document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.onclick = () => {
    const f = chip.dataset.filter;
    if (f === "all") {
      activeFilters = { annotated: false, pinned: false, hasLyrics: false };
    } else {
      activeFilters[f] = !activeFilters[f];
    }
    syncFilterChipsUI();
    renderSongList();
  };
});

// Sort dropdown
document.getElementById("sort-select").onchange = (e) => {
  activeSort = e.target.value;
  renderSongList();
};

document.getElementById("clear-artist-filter").onclick = () => { activeArtistFilter = null; renderAll(); };
document.getElementById("dismiss-announcement").onclick = () => document.getElementById("announcement-banner").classList.add("hidden");

document.getElementById("btn-theme").onclick = () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyAppearance();
  saveState();
};

document.getElementById("btn-backup").onclick = () => openModal("modal-backup");
document.querySelectorAll("[data-bg]").forEach(btn => btn.onclick = () => {
  state.bgPreset = btn.dataset.bg;
  applyAppearance();
  saveState();
});
document.querySelectorAll("[data-accent]").forEach(btn => btn.onclick = () => {
  state.accent = btn.dataset.accent;
  applyAppearance();
  saveState();
});

document.getElementById("btn-export-json").onclick = () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "lyricnote-backup.json";
  a.click();
};
document.getElementById("input-import-json").onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = { ...state, ...parsed, sessionUser: null };
      state.suggestions ??= [];
      state.favorites ??= [];
      saveState();
      await Promise.all([
        syncSongsToCloud(),
        syncUsersToCloud(),
        syncRequestsToCloud(),
        syncSuggestionsToCloud(),
        syncPathToCloud("announcement", state.announcement || "")
      ]);
      applyAppearance();
      renderAll();
      alert("Backup imported & synced to cloud!");
    } catch {
      alert("Invalid backup file.");
    }
  };
  reader.readAsText(file);
};

document.getElementById("btn-pin-song")?.addEventListener("click", () => {
  if (!currentSongId) return;
  if (state.favorites.includes(currentSongId)) {
    state.favorites = state.favorites.filter(x => x !== currentSongId);
  } else {
    state.favorites.unshift(currentSongId);
  }
  saveState();
  openSong(currentSongId);
  renderSongList();
});

document.getElementById("btn-select-lines")?.addEventListener("click", () => {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song) return;
  lineSelectMode = !lineSelectMode;
  if (!lineSelectMode) selectedLineIndices = [];
  updateSelectionToolbar();
  renderSongLyrics(song);
});

document.getElementById("btn-clear-selection")?.addEventListener("click", () => {
  const song = state.songs.find(s => s.id === currentSongId);
  selectedLineIndices = [];
  updateSelectionToolbar();
  if (song) renderSongLyrics(song);
});

function buildSharePayload(song) {
  const lines = (song.lyrics || "").split("\n");
  if (!lineSelectMode) selectedLineIndices = [];
  if (selectedLineIndices.length) {
    const picked = selectedLineIndices.map(i => (lines[i] || "").trim()).filter(Boolean);
    const quote = picked.join("\n") || song.title;
    const notes = picked.map(l => song.notes?.[l]).filter(Boolean);
    return { quote, noteText: notes[0] || "" };
  }
  const firstNote = Object.entries(song.notes || {})[0];
  if (firstNote) return { quote: firstNote[0], noteText: firstNote[1] };
  return { quote: lines[0] || song.title, noteText: "" };
}

function renderShareCardPreview(song, payload) {
  const preview = document.getElementById("share-card-preview");
  preview.className = `share-card theme-${activeShareTheme}`;
  preview.innerHTML = `
    <h3>${escapeHtml(song.title)}</h3>
    <div class="share-artist">${escapeHtml(song.artist)}</div>
    <blockquote>${escapeHtml(payload.quote)}</blockquote>
    ${payload.noteText ? `<div class="share-note">${escapeHtml(payload.noteText)}</div>` : ""}
    <div class="share-footer">LyricNote • ${escapeHtml(activeShareTheme.toUpperCase())}</div>`;
  document.querySelectorAll("[data-card-theme]").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cardTheme === activeShareTheme);
  });
}

function openShareModalForCurrentSong() {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song) return;
  const payload = buildSharePayload(song);
  renderShareCardPreview(song, payload);

  document.querySelectorAll("[data-card-theme]").forEach(btn => {
    btn.onclick = () => {
      activeShareTheme = btn.dataset.cardTheme;
      renderShareCardPreview(song, payload);
    };
  });

  const dlBtn = document.getElementById("btn-download-share-png");
  if (dlBtn) {
    dlBtn.onclick = () => {
      const theme = SHARE_CARD_THEMES[activeShareTheme] || SHARE_CARD_THEMES.midnight;
      const canvas = document.createElement("canvas");
      canvas.width = 960;
      canvas.height = 960;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 960, 960);
      grad.addColorStop(0, theme.bgTop);
      grad.addColorStop(1, theme.bgBottom);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 960, 960);
      ctx.fillStyle = theme.accent;
      ctx.fillRect(72, 140, 8, 680);
      ctx.fillStyle = theme.text;
      ctx.font = "700 46px sans-serif";
      ctx.fillText(song.title, 116, 205);
      ctx.fillStyle = theme.sub;
      ctx.font = "400 28px sans-serif";
      ctx.fillText(song.artist, 116, 255);
      ctx.fillStyle = theme.text;
      ctx.font = "600 32px sans-serif";
      const quoteLines = payload.quote.split("\n").slice(0, 4);
      quoteLines.forEach((ql, idx) => ctx.fillText(ql.slice(0, 46), 116, 370 + idx * 54));
      if (payload.noteText) {
        ctx.fillStyle = theme.sub;
        ctx.font = "400 25px sans-serif";
        ctx.fillText(payload.noteText.slice(0, 72), 116, 630);
      }
      ctx.fillStyle = theme.sub;
      ctx.font = "600 20px sans-serif";
      ctx.fillText(`LYRICNOTE • ${activeShareTheme.toUpperCase()}`, 116, 800);
      const a = document.createElement("a");
      a.download = `${song.title.toLowerCase().replace(/\s+/g, "-")}-${activeShareTheme}-card.png`;
      a.href = canvas.toDataURL("image/png");
      a.click();
    };
  }
  openModal("modal-share");
}

document.getElementById("btn-share-card").onclick = openShareModalForCurrentSong;
document.getElementById("btn-share-selected")?.addEventListener("click", openShareModalForCurrentSong);

document.getElementById("btn-profile")?.addEventListener("click", () => {
  const me = getCurrentUser();
  if (!me) return;
  document.getElementById("profile-current-username").textContent = me.username;
  document.getElementById("input-new-username").value = me.username;
  const msg = document.getElementById("profile-msg");
  msg.classList.add("hidden");
  msg.textContent = "";
  openModal("modal-profile");
});

document.getElementById("form-profile-username")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const me = getCurrentUser();
  if (!me) return;
  const nextName = document.getElementById("input-new-username").value.trim();
  const msg = document.getElementById("profile-msg");
  const showProfileMsg = (txt) => { msg.textContent = txt; msg.classList.remove("hidden"); };

  if (!/^[a-zA-Z0-9._-]{2,24}$/.test(nextName)) return showProfileMsg("Use 2-24 letters, numbers, dots, underscores, or hyphens.");
  if (nextName === me.username) return showProfileMsg("Enter a different username.");
  await refreshUsersFromCloudOnce();
  if (state.users.some(u => u.username.toLowerCase() === nextName.toLowerCase())) return showProfileMsg("That username is already taken.");

  const oldName = me.username;
  const localUser = state.users.find(u => u.username === oldName);
  if (localUser) localUser.username = nextName;
  state.sessionUser = { ...(state.sessionUser || {}), username: nextName };
  state.suggestions.forEach(s => { if (s.username === oldName) s.username = nextName; });
  state.requests.forEach(r => { if (r.username === oldName) r.username = nextName; });
  state.logs.forEach(l => { if (l.who === oldName) l.who = nextName; });

  if (firebaseAuthInstance?.currentUser?.updateProfile) {
    firebaseAuthInstance.currentUser.updateProfile({ displayName: nextName }).catch(() => {});
  }

  addLog(`Renamed "${oldName}" -> "${nextName}"`);
  saveState();
  await Promise.all([syncUsersToCloud(), syncSuggestionsToCloud(), syncRequestsToCloud()]);
  if (firebaseDbInstance && me.uid) {
    await firebaseDbInstance.ref(`profiles/${me.uid}`).update({ username: nextName, updatedAt: Date.now() }).catch(() => {});
  }
  renderAll();
  closeAllModals();
  alert(`Username updated to ${nextName}.`);
});

document.getElementById("btn-suggest")?.addEventListener("click", () => {
  const me = getCurrentUser();
  if (!me) return;
  const mine = state.suggestions.filter(s => s.username === me.username);
  const listEl = document.getElementById("my-suggestions-list");
  if (listEl) {
    listEl.innerHTML = mine.map(s =>
      `<div class="admin-card small"><strong>${escapeHtml(s.type)}</strong> (${escapeHtml(s.status)}): ${escapeHtml(s.message)}</div>`
    ).join("");
  }
  openModal("modal-suggest");
});

document.getElementById("form-suggest")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const me = getCurrentUser();
  if (!me) return;
  state.suggestions.unshift({
    id: "sug_" + Date.now(),
    username: me.username,
    type: document.getElementById("suggest-type").value,
    message: document.getElementById("suggest-message").value.trim(),
    status: "Pending",
    createdAt: Date.now()
  });
  addLog(`Submitted ${document.getElementById("suggest-type").value} suggestion`);
  saveState();
  await syncSuggestionsToCloud();
  renderAll();
  e.target.reset();
  closeAllModals();
  alert("Suggestion sent to Admin!");
});

document.getElementById("btn-add-song").onclick = () => {
  document.getElementById("song-form-title").textContent = "Add Song";
  document.getElementById("edit-song-id").value = "";
  document.getElementById("song-form").reset();
  openModal("modal-song-form");
};

document.getElementById("btn-edit-song").onclick = () => {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song) return;
  document.getElementById("song-form-title").textContent = "Edit Song";
  document.getElementById("edit-song-id").value = song.id;
  document.getElementById("input-song-title").value = song.title;
  document.getElementById("input-song-artist").value = song.artist;
  document.getElementById("input-song-lyrics").value = song.lyrics || "";
  document.getElementById("input-song-notes").value = Object.entries(song.notes || {}).map(([k, v]) => `${k} :: ${v}`).join("\n");
  closeAllModals();
  openModal("modal-song-form");
};

document.getElementById("btn-delete-song").onclick = async () => {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song || !confirm(`Delete "${song.title}"?`)) return;
  state.songs = state.songs.filter(s => s.id !== currentSongId);
  state.favorites = state.favorites.filter(id => id !== currentSongId);
  addLog(`Deleted song "${song.title}"`);
  saveState();
  await syncSongsToCloud();
  closeAllModals();
  renderAll();
};

document.getElementById("song-form").onsubmit = async (e) => {
  e.preventDefault();
  const id = document.getElementById("edit-song-id").value;
  const title = document.getElementById("input-song-title").value.trim();
  const artist = document.getElementById("input-song-artist").value.trim();
  const lyrics = document.getElementById("input-song-lyrics").value.trim();
  const notesRaw = document.getElementById("input-song-notes").value.trim();
  const notes = {};
  notesRaw.split("\n").forEach(line => {
    const [k, ...rest] = line.split("::");
    if (k && rest.length) notes[k.trim()] = rest.join("::").trim();
  });
  if (id) {
    const s = state.songs.find(x => x.id === id);
    if (s) { Object.assign(s, { title, artist, lyrics, notes }); addLog(`Edited song "${title}"`); }
  } else {
    state.songs.unshift({ id: "s_" + Date.now(), title, artist, lyrics, notes });
    addLog(`Added song "${title}"`);
  }
  saveState();
  await syncSongsToCloud();
  closeAllModals();
  renderAll();
};

document.getElementById("btn-auth").onclick = async () => {
  if (state.sessionUser) {
    isSigningOutManually = true;
    if (firebaseAuthInstance?.signOut) await firebaseAuthInstance.signOut().catch(() => {});
    state.sessionUser = null;
    saveState();
    clearLoginInputs();
    renderAll();
    setTimeout(() => { isSigningOutManually = false; }, 300);
    return;
  }
  clearLoginInputs();
  document.getElementById("auth-message").classList.add("hidden");
  openModal("modal-auth");
};

document.querySelectorAll("[data-auth-tab]").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("[data-auth-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    ["login", "signup", "forgot", "status"].forEach(t => {
      document.getElementById("form-" + t).classList.toggle("hidden", t !== btn.dataset.authTab);
    });
    document.getElementById("auth-message").classList.add("hidden");
  };
});

function showAuthMsg(text) {
  const el = document.getElementById("auth-message");
  el.textContent = text;
  el.classList.remove("hidden");
}

document.getElementById("form-login").onsubmit = async (e) => {
  e.preventDefault();
  const uname = document.getElementById("login-username").value.trim();
  const pw = document.getElementById("login-password").value;

  if (ensureFirebaseInit() && firebaseAuthInstance && uname.includes("@")) {
    try {
      const cred = await firebaseAuthInstance.signInWithEmailAndPassword(uname, pw);
      const fbUser = cred.user;
      await refreshUsersFromCloudOnce();
      const display = fbUser.displayName || uname.split("@")[0];
      const matched = state.users.find(u => u.username.toLowerCase() === display.toLowerCase());
      state.sessionUser = {
        uid: fbUser.uid,
        email: fbUser.email || uname,
        username: matched?.username || display,
        provider: "password",
        role: matched?.role || "user"
      };
      saveState();
      clearLoginInputs();
      closeAllModals();
      renderAll();
      return;
    } catch (err) {
      if (err.code !== "auth/user-not-found") return showAuthMsg(err.message || "Firebase sign-in failed.");
    }
  }

  await refreshUsersFromCloudOnce();
  const user = state.users.find(u => u.username.toLowerCase() === uname.toLowerCase());
  if (!user) return showAuthMsg("Invalid username or password.");
  if (user.banned) return showAuthMsg("This account is banned.");
  if (user.mustChangePassword && user.tempCreatedAt && isExpired(user.tempCreatedAt)) {
    return showAuthMsg("Temporary password expired. Please submit a new Forgot Password request.");
  }
  const hash = await hashPassword(pw);
  if (user.passwordHash !== hash) return showAuthMsg("Invalid username or password.");

  state.sessionUser = { username: user.username, role: user.role };
  saveState();
  clearLoginInputs();
  closeAllModals();
  renderAll();
  if (user.mustChangePassword) openModal("modal-force-pw");
};

document.getElementById("form-force-pw").onsubmit = async (e) => {
  e.preventDefault();
  const p1 = document.getElementById("new-pw-input").value;
  const p2 = document.getElementById("confirm-pw-input").value;
  if (p1 !== p2) {
    const m = document.getElementById("force-pw-msg");
    m.textContent = "Passwords do not match.";
    m.classList.remove("hidden");
    return;
  }
  const user = getCurrentUser();
  if (!user) return;
  const localUser = state.users.find(u => u.username === user.username);
  if (localUser) {
    localUser.passwordHash = await hashPassword(p1);
    localUser.mustChangePassword = false;
    delete localUser.tempCreatedAt;
  }
  saveState();
  await syncUsersToCloud();
  e.target.reset();
  closeAllModals();
};

// ===== OPEN SIGNUP (Option C) =====
document.getElementById("form-signup").onsubmit = async (e) => {
  e.preventDefault();
  const uname = document.getElementById("signup-username").value.trim();
  const pw = document.getElementById("signup-password").value;

  if (!/^[a-zA-Z0-9._-]{2,24}$/.test(uname)) {
    return showAuthMsg("Username: 2-24 letters, numbers, dots, underscores, or hyphens only.");
  }
  if (pw.length < 6) {
    return showAuthMsg("Password must be at least 6 characters.");
  }
  if (!canSignupNow()) {
    return showAuthMsg("Too many signups from this browser. Try again later.");
  }

  await refreshUsersFromCloudOnce();
  if (state.users.some(u => u.username.toLowerCase() === uname.toLowerCase())) {
    return showAuthMsg("That username is already taken.");
  }

  const newUser = {
    username: uname,
    passwordHash: await hashPassword(pw),
    role: "user",
    banned: false,
    permissions: defaultPermissions("user"),
    mustChangePassword: false,
    createdAt: Date.now()
  };
  state.users.push(newUser);
  state.sessionUser = { username: uname, role: "user" };
  addLog(`New user signed up: "${uname}"`);
  saveState();
  await Promise.all([syncUsersToCloud(), syncLogsToCloud()]);
  renderAll();
  showAuthMsg("Account created! You are now signed in.");
  e.target.reset();
  setTimeout(() => closeAllModals(), 900);
};

document.getElementById("form-forgot").onsubmit = async (e) => {
  e.preventDefault();
  const uname = document.getElementById("forgot-username").value.trim();

  if (ensureFirebaseInit() && firebaseAuthInstance && uname.includes("@")) {
    try {
      await firebaseAuthInstance.sendPasswordResetEmail(uname);
      showAuthMsg(`Password reset email sent to ${uname}.`);
      e.target.reset();
      return;
    } catch (err) {
      return showAuthMsg(err.message || "Could not send reset email.");
    }
  }

  const check = canSubmitResetRequest(state.requests, uname);
  if (!check.ok) return showAuthMsg(check.msg);

  const ticket = makeTicket();
  state.requests.unshift({
    ticket,
    type: "reset",
    username: uname,
    status: "Pending",
    createdAt: Date.now()
  });
  saveState();
  await syncRequestsToCloud();
  renderAll();
  showAuthMsg(`If that account exists, a reset request was sent. Ticket: ${ticket}`);
  e.target.reset();
};

document.getElementById("form-status").onsubmit = (e) => {
  e.preventDefault();
  const code = document.getElementById("status-ticket").value.trim().toUpperCase();
  const req = state.requests.find(r => r.ticket === code && r.type === "reset");
  const box = document.getElementById("status-result");
  box.classList.remove("hidden");
  if (!req) { box.textContent = "Ticket not found (only password reset tickets are tracked here)."; return; }
  const expiredNote = req.status === "Pending" && isExpired(req.createdAt) ? " (Expired)" : "";
  box.textContent = `${req.ticket} • RESET • Status: ${req.status}${expiredNote}`;
};

document.getElementById("btn-admin-panel").onclick = () => {
  renderAdminConsole();
  openModal("modal-admin");
};

document.querySelectorAll("[data-admin-tab]").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("[data-admin-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    ["inbox", "suggestions", "admins", "log", "notice"].forEach(t => {
      const el = document.getElementById("admin-tab-" + t);
      if (el) el.classList.toggle("hidden", t !== btn.dataset.adminTab);
    });
  };
});

document.getElementById("form-announcement").onsubmit = async (e) => {
  e.preventDefault();
  state.announcement = document.getElementById("input-announcement").value.trim();
  addLog("Updated pinned announcement");
  saveState();
  await syncPathToCloud("announcement", state.announcement);
  renderAll();
  closeAllModals();
};
document.getElementById("btn-clear-announcement").onclick = async () => {
  state.announcement = "";
  saveState();
  await syncPathToCloud("announcement", "");
  renderAll();
};

const createUserForm = document.getElementById("form-create-user");
const newUserRoleSelect = document.getElementById("new-user-role");
const newUserPermsBox = document.getElementById("new-user-perms");

function showCreateUserMsg(text) {
  const el = document.getElementById("create-user-msg");
  el.textContent = text;
  el.classList.remove("hidden");
}

newUserRoleSelect.addEventListener("change", () => {
  newUserPermsBox.classList.toggle("hidden", newUserRoleSelect.value !== "admin");
});

createUserForm.onsubmit = async (e) => {
  e.preventDefault();
  const me = getCurrentUser();
  if (!me || me.role !== "main-admin") return showCreateUserMsg("Only Main Admin can create accounts directly.");

  const username = document.getElementById("new-user-username").value.trim();
  const password = document.getElementById("new-user-password").value;
  const role = newUserRoleSelect.value === "admin" ? "admin" : "user";
  const forceChange = document.getElementById("new-user-force-pw").checked;

  if (!/^[a-zA-Z0-9._-]{2,24}$/.test(username)) return showCreateUserMsg("Use 2-24 letters, numbers, dots, underscores, or hyphens.");
  if (password.length < 6) return showCreateUserMsg("Password must be at least 6 characters.");

  await refreshUsersFromCloudOnce();
  if (state.users.some(u => u.username.toLowerCase() === username.toLowerCase())) return showCreateUserMsg("Username already exists.");
  if (role === "admin" && !canAddCoAdmin(state.users)) return showCreateUserMsg(`Admin cap reached! Max ${AUTH_RULES.MAX_ADMINS} admins allowed.`);

  const permissions = role === "admin"
    ? {
        manageSongs: document.getElementById("new-perm-songs").checked,
        manageApprovals: document.getElementById("new-perm-approvals").checked,
        manageAdmins: false
      }
    : defaultPermissions("user");

  const newUser = {
    username,
    passwordHash: await hashPassword(password),
    role,
    banned: false,
    permissions,
    mustChangePassword: forceChange
  };
  if (forceChange) newUser.tempCreatedAt = Date.now();

  state.users.push(newUser);
  addLog(`Created ${role} account "${username}"`);
  saveState();
  await syncUsersToCloud();
  createUserForm.reset();
  newUserPermsBox.classList.add("hidden");
  showCreateUserMsg(`Created ${role === "admin" ? "Co-Admin" : "Normal User"} "${username}".`);
  renderAll();
  renderAdminConsole();
};

function renderAdminConsole() {
  const me = getCurrentUser();
  const inbox = document.getElementById("admin-tab-inbox");
  const sugEl = document.getElementById("admin-tab-suggestions");
  const adminsListEl = document.getElementById("admins-list");
  const logEl = document.getElementById("admin-tab-log");

  const resetRequests = state.requests.filter(r => r.type === "reset");

  if (!hasPermission(me, "manageApprovals")) {
    inbox.innerHTML = `<p class="muted">You do not have permission to manage approvals.</p>`;
  } else if (!resetRequests.length) {
    inbox.innerHTML = `<p class="muted">No password reset requests yet.</p>`;
  } else {
    inbox.innerHTML = resetRequests.map(r => {
      const expired = r.status === "Pending" && isExpired(r.createdAt);
      return `
      <div class="admin-card">
        <div class="admin-card-row">
          <span><strong>${escapeHtml(r.username)}</strong> • RESET • <code>${r.ticket}</code></span>
          <span class="muted">${expired ? "Expired" : r.status}</span>
        </div>
        ${r.status === "Pending" && !expired ? `
          <div class="form-actions" style="margin-top:8px;">
            <button class="btn-primary" data-approve="${r.ticket}">Reset Temp PW</button>
            <button class="btn-danger" data-reject="${r.ticket}">Reject</button>
          </div>` : ""}
      </div>`;
    }).join("");

    inbox.querySelectorAll("[data-approve]").forEach(btn => btn.onclick = async () => {
      const req = state.requests.find(x => x.ticket === btn.dataset.approve);
      if (!req) return;
      const u = state.users.find(x => x.username.toLowerCase() === req.username.toLowerCase());
      if (u) {
        const tempPw = "temp" + Math.floor(1000 + Math.random() * 9000);
        u.passwordHash = await hashPassword(tempPw);
        u.mustChangePassword = true;
        u.tempCreatedAt = Date.now();
        alert(`Temporary password for ${u.username}: ${tempPw} (expires in 24h)`);
      }
      req.status = "Reset Done";
      addLog(`Reset password for "${req.username}"`);
      saveState();
      await Promise.all([syncUsersToCloud(), syncRequestsToCloud()]);
      renderAll();
      renderAdminConsole();
    });

    inbox.querySelectorAll("[data-reject]").forEach(btn => btn.onclick = async () => {
      const req = state.requests.find(x => x.ticket === btn.dataset.reject);
      if (!req) return;
      req.status = "Rejected";
      addLog(`Rejected reset for "${req.username}"`);
      saveState();
      await syncRequestsToCloud();
      renderAll();
      renderAdminConsole();
    });
  }

  if (sugEl) {
    sugEl.innerHTML = state.suggestions.length
      ? state.suggestions.map(s => `
          <div class="admin-card">
            <div class="admin-card-row">
              <span><strong>${escapeHtml(s.username)}</strong> • ${escapeHtml(s.type)} • <span class="muted">${escapeHtml(s.status)}</span></span>
              <div class="form-actions">
                ${s.status === "Pending" ? `<button class="btn-primary" data-sug-done="${s.id}">Mark Done</button>` : ""}
                <button class="btn-danger" data-sug-del="${s.id}">Delete</button>
              </div>
            </div>
            <p style="margin-top:8px;">${escapeHtml(s.message)}</p>
          </div>
        `).join("")
      : `<p class="muted">No suggestions yet.</p>`;

    sugEl.querySelectorAll("[data-sug-done]").forEach(b => b.onclick = async () => {
      const item = state.suggestions.find(x => x.id === b.dataset.sugDone);
      if (item) item.status = "Done";
      saveState();
      await syncSuggestionsToCloud();
      renderAll();
      renderAdminConsole();
    });
    sugEl.querySelectorAll("[data-sug-del]").forEach(b => b.onclick = async () => {
      state.suggestions = state.suggestions.filter(x => x.id !== b.dataset.sugDel);
      saveState();
      await syncSuggestionsToCloud();
      renderAll();
      renderAdminConsole();
    });
  }

  const adminCount = state.users.filter(u => (u.role === "main-admin" || u.role === "admin") && !u.banned).length;
  const isMainAdmin = me?.role === "main-admin";

  createUserForm.classList.toggle("hidden", !isMainAdmin);
  document.getElementById("admin-cap-label").textContent =
    `Admins: ${adminCount} / ${AUTH_RULES.MAX_ADMINS} (1 Main + max 2 Co-Admins)`;

  const roleOptionAdmin = newUserRoleSelect.querySelector('option[value="admin"]');
  if (roleOptionAdmin) {
    roleOptionAdmin.disabled = !canAddCoAdmin(state.users);
    roleOptionAdmin.textContent = roleOptionAdmin.disabled ? "Co-Admin (Cap Reached)" : "Co-Admin";
  }

  adminsListEl.innerHTML = state.users.map(u => `
    <div class="admin-card">
      <div class="admin-card-row">
        <span><strong>${escapeHtml(u.username)}</strong> <span class="muted">(${u.role})</span> ${u.banned ? `<span class="badge">BANNED</span>` : ""}</span>
        ${isMainAdmin && u.role !== "main-admin" ? `
          <div class="form-actions">
            <button class="btn-ghost" data-toggle-admin="${escapeHtml(u.username)}">
              ${u.role === "admin" ? "Demote to User" : "Make Co-Admin"}
            </button>
            <button class="btn-ghost" data-reset-user="${escapeHtml(u.username)}">Reset PW</button>
            <button class="btn-ghost" data-ban-user="${escapeHtml(u.username)}">${u.banned ? "Unban" : "Ban"}</button>
            <button class="btn-danger" data-del-user="${escapeHtml(u.username)}">Delete</button>
          </div>` : ""}
      </div>
      ${isMainAdmin && u.role === "admin" ? `
        <div class="perm-toggles">
          <label><input type="checkbox" data-perm="manageSongs" data-user="${escapeHtml(u.username)}" ${u.permissions?.manageSongs ? "checked" : ""}/> Songs/Notes</label>
          <label><input type="checkbox" data-perm="manageApprovals" data-user="${escapeHtml(u.username)}" ${u.permissions?.manageApprovals ? "checked" : ""}/> User Approvals</label>
        </div>` : ""}
    </div>
  `).join("");

  adminsListEl.querySelectorAll("[data-toggle-admin]").forEach(btn => btn.onclick = async () => {
    const u = state.users.find(x => x.username === btn.dataset.toggleAdmin);
    if (!u) return;
    if (u.role === "admin") {
      u.role = "user";
      u.permissions = defaultPermissions("user");
      addLog(`Demoted "${u.username}" to user`);
    } else {
      if (!canAddCoAdmin(state.users)) { alert(`Admin cap reached! Max ${AUTH_RULES.MAX_ADMINS} admins allowed.`); return; }
      u.role = "admin";
      u.permissions = defaultPermissions("admin");
      addLog(`Promoted "${u.username}" to co-admin`);
    }
    saveState();
    await syncUsersToCloud();
    renderAll();
    renderAdminConsole();
  });

  adminsListEl.querySelectorAll("[data-reset-user]").forEach(btn => btn.onclick = async () => {
    const u = state.users.find(x => x.username === btn.dataset.resetUser);
    if (!u) return;
    const tempPw = "temp" + Math.floor(1000 + Math.random() * 9000);
    u.passwordHash = await hashPassword(tempPw);
    u.mustChangePassword = true;
    u.tempCreatedAt = Date.now();
    addLog(`Reset password for "${u.username}"`);
    saveState();
    await syncUsersToCloud();
    alert(`Temporary password for ${u.username}: ${tempPw} (expires in 24h)`);
  });

  adminsListEl.querySelectorAll("[data-ban-user]").forEach(btn => btn.onclick = async () => {
    const u = state.users.find(x => x.username === btn.dataset.banUser);
    if (!u) return;
    u.banned = !u.banned;
    addLog(`${u.banned ? "Banned" : "Unbanned"} "${u.username}"`);
    saveState();
    await syncUsersToCloud();
    renderAll();
    renderAdminConsole();
  });

  adminsListEl.querySelectorAll("[data-del-user]").forEach(btn => btn.onclick = async () => {
    const targetName = btn.dataset.delUser;
    if (!confirm(`Delete user "${targetName}"?`)) return;
    state.users = state.users.filter(x => x.username !== targetName);
    addLog(`Deleted user "${targetName}"`);
    saveState();
    await syncUsersToCloud();
    renderAll();
    renderAdminConsole();
  });

  adminsListEl.querySelectorAll("[data-perm]").forEach(cb => cb.onchange = async () => {
    const u = state.users.find(x => x.username === cb.dataset.user);
    if (!u) return;
    u.permissions = u.permissions || defaultPermissions("admin");
    u.permissions[cb.dataset.perm] = cb.checked;
    addLog(`Updated ${cb.dataset.perm} for "${u.username}" -> ${cb.checked}`);
    saveState();
    await syncUsersToCloud();
  });

  logEl.innerHTML = state.logs.length
    ? state.logs.map(l => `<div class="admin-card"><strong>${escapeHtml(l.who)}</strong> — ${escapeHtml(l.action)} <span class="muted small">(${escapeHtml(l.time)})</span></div>`).join("")
    : `<p class="muted">No activity logged yet.</p>`;
}

async function signInWithGoogleLyricNote() {
  if (!ensureFirebaseInit() || !firebaseAuthInstance) throw new Error("Firebase Auth is not available.");
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    await firebaseAuthInstance.signInWithPopup(provider);
  } catch (err) {
    if (err.code === "auth/popup-blocked" || err.code === "auth/operation-not-supported-in-this-environment") {
      await firebaseAuthInstance.signInWithRedirect(provider);
    } else throw err;
  }
}

function injectGoogleSignInButton(modal) {
  if (!modal || modal.querySelector("#google-signin-btn")) return;
  const form = modal.querySelector("#form-login") || modal.querySelector("form") || modal;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "google-signin-btn";
  btn.className = "btn-ghost";
  btn.textContent = "Continue with Google";
  btn.style.width = "100%";
  btn.style.marginTop = "10px";
  btn.onclick = async () => {
    try {
      await signInWithGoogleLyricNote();
      closeAllModals();
    } catch (err) {
      showAuthMsg(err?.message || "Google sign-in failed.");
    }
  };
  form.appendChild(btn);
}

function initFirebaseAuthBridge() {
  if (!ensureFirebaseInit() || !firebaseAuthInstance) return;
  firebaseAuthInstance.onAuthStateChanged(async (fbUser) => {
    if (!fbUser) {
      if (isSigningOutManually || state.sessionUser?.uid) {
        state.sessionUser = null;
        saveState();
        renderAll();
      }
      return;
    }
    await refreshUsersFromCloudOnce();
    const email = fbUser.email || "";
    const username = fbUser.displayName || (email ? email.split("@")[0] : "user");
    const matchedLocal = state.users.find(u => u.username.toLowerCase() === username.toLowerCase());
    state.sessionUser = {
      uid: fbUser.uid,
      email,
      username: matchedLocal?.username || username,
      provider: fbUser.providerData?.[0]?.providerId || "firebase",
      role: matchedLocal?.role || "user"
    };
    if (firebaseDbInstance) {
      firebaseDbInstance.ref(`profiles/${fbUser.uid}`).set({
        username: state.sessionUser.username,
        email,
        updatedAt: Date.now()
      }).catch(() => {});
    }
    saveState();
    renderAll();
  });
}

function asArray(val) {
  if (!val) return [];
  return Array.isArray(val) ? val.filter(Boolean) : Object.values(val).filter(Boolean);
}

function initCloudLiveSync() {
  if (!ensureFirebaseInit() || !firebaseDbInstance) return;

  firebaseDbInstance.ref("songs").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    const cloudSongs = asArray(val).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    if (!cloudSongs.length) return;
    state.songs = cloudSongs;
    saveState();
    renderRecentStrip();
    renderSongList();
    if (currentSongId) {
      const active = state.songs.find(s => s.id === currentSongId);
      if (active) renderSongLyrics(active);
    }
  });

  firebaseDbInstance.ref("users").on("value", (snap) => {
    const val = snap.val();
    if (!val || typeof val !== "object") return;
    state.users = asArray(val);
    saveState();
    renderAll();
    if (!document.getElementById("modal-admin")?.classList.contains("hidden")) {
      renderAdminConsole();
    }
  });

  firebaseDbInstance.ref("requests").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.requests = asArray(val);
    saveState();
    renderAll();
  });

  firebaseDbInstance.ref("suggestions").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.suggestions = asArray(val);
    saveState();
    renderAll();
  });

  firebaseDbInstance.ref("logs").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.logs = asArray(val).slice(0, 80);
    saveState();
    if (!document.getElementById("modal-admin")?.classList.contains("hidden")) {
      renderAdminConsole();
    }
  });

  firebaseDbInstance.ref("announcement").on("value", (snap) => {
    const text = snap.val();
    if (typeof text === "string") {
      state.announcement = text;
      saveState();
      renderAll();
    }
  });
}

initState();
