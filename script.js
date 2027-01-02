const STORAGE_KEY = "lyricnote_state_v13";
const SONGS_DATA_URL = "./songs-data.json";
const MAIN_ADMIN_EMAIL = "ime80010@gmail.com";
const GUEST_MAX_SONGS = 2;
const GUEST_SEEN_KEY = "lyricnote_guest_seen_ids_v1";

const AUTH_RULES = {
  MAX_ADMINS: 3,
  APPEAL_COOLDOWN_MS: 24 * 60 * 60 * 1000,
  MAX_APPEALS_PER_USER: 2,
  SUGGEST_RATE_WINDOW_MS: 60 * 60 * 1000,
  SUGGEST_RATE_MAX: 5,
  SESSION_TTL_MS: 30 * 24 * 60 * 60 * 1000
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

let firebaseAuthInstance = null;
let firebaseDbInstance = null;
let isSigningOutManually = false;
let popoverTimer = null;
let autoScrollTimer = null;
let cloudLoaded = { songs: false };
let pendingCloudSync = false;
let reportTarget = null;
let modalHistoryOpen = false;
let exitArmed = false;
let exitTimer = null;

function ensureFirebaseInit() {
  if (!window.firebase || !FIREBASE_CONFIG.databaseURL.startsWith("https://")) return false;
  if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
  firebaseAuthInstance = firebase.auth ? firebase.auth() : null;
  firebaseDbInstance = firebase.database ? firebase.database() : null;
  return true;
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

function escapeHtml(s = "") {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function asArray(val) {
  if (!val) return [];
  return Array.isArray(val) ? val.filter(Boolean) : Object.values(val).filter(Boolean);
}

function dedupeSongsById(list = []) {
  const map = new Map();
  list.forEach((s, idx) => {
    if (!s || !s.id) return;
    if (!map.has(s.id)) map.set(s.id, { ...s, order: s.order ?? idx });
    else {
      const existing = map.get(s.id);
      map.set(s.id, { ...existing, ...s, order: existing.order ?? idx });
    }
  });
  return [...map.values()];
}

function showToast(message, type = "info", duration = 3200) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => {
    toast.classList.remove("show");
    setTimeout(() => toast.remove(), 250);
  }, duration);
}

function friendlyAuthError(err) {
  const code = err?.code || "";
  const map = {
    "auth/invalid-credential": "Email/username or password is incorrect.",
    "auth/invalid-email": "Please enter a valid email address.",
    "auth/user-not-found": "No account found with this email.",
    "auth/wrong-password": "Incorrect password. Try again.",
    "auth/email-already-in-use": "This email is already registered. Try logging in.",
    "auth/weak-password": "Password must be at least 6 characters.",
    "auth/too-many-requests": "Too many attempts. Please wait a moment.",
    "auth/network-request-failed": "Network error. Check your internet connection.",
    "auth/popup-closed-by-user": "Google sign-in cancelled.",
    "auth/popup-blocked": "Popup blocked. Allow popups and try again.",
    "auth/credential-already-in-use": "This credential is already linked to another account.",
    "auth/provider-already-linked": "Password provider is already linked."
  };
  return map[code] || err?.message || "Something went wrong. Please try again.";
}

function setButtonLoading(btn, loading, loadingText = "Please wait...") {
  if (!btn) return;
  if (loading) {
    btn.dataset.originalText = btn.textContent;
    btn.textContent = loadingText;
    btn.disabled = true;
    btn.classList.add("btn-loading");
  } else {
    btn.textContent = btn.dataset.originalText || btn.textContent;
    btn.disabled = false;
    btn.classList.remove("btn-loading");
  }
}

function initialsOf(name = "") {
  const parts = String(name).trim().split(/[\s._-]+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function avatarColor(name = "") {
  const palette = ["#60a5fa", "#a78bfa", "#34d399", "#fb7185", "#f59e0b", "#38bdf8", "#f472b6"];
  let h = 0;
  for (let i = 0; i < String(name).length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return palette[h % palette.length];
}

function extractYouTubeId(url = "") {
  const s = String(url).trim();
  if (!s) return "";
  const m = s.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : "";
}

function dateKeyLocal(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getGuestSeenIds() {
  try {
    const arr = JSON.parse(localStorage.getItem(GUEST_SEEN_KEY) || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch { return []; }
}

function saveGuestSeenIds(ids) {
  try { localStorage.setItem(GUEST_SEEN_KEY, JSON.stringify(ids.slice(0, GUEST_MAX_SONGS))); } catch {}
}

let state = {
  songs: DEFAULT_SONGS,
  users: [],
  deletedUsers: [],
  bannedUids: [],
  appeals: [],
  appealCooldowns: {},
  suggestions: [],
  reports: [],
  favorites: [],
  recentIds: [],
  logs: [],
  searchHistory: [],
  suggestTimestamps: {},
  announcement: "",
  featuredSongId: "",
  theme: "dark",
  themeManual: false,
  bgPreset: "default",
  accent: "#60a5fa",
  glass: true,
  highContrast: false,
  lyricsFontSize: 16,
  tourSeen: false,
  lastSeenNotifs: "",
  streakCount: 1,
  lastStreakDate: "",
  sessionUser: null,
  sessionLoginAt: 0
};

let activeArtistFilter = null;
let currentSongId = null;
let dragSourceId = null;
let lineSelectMode = false;
let selectedLineIndices = [];
let activeShareTheme = "midnight";
let activeFilters = { annotated: false, pinned: false, hasLyrics: false };
let activeSort = "az";
let pendingGoogleUser = null;
let lastDeletedSong = null;
let bulkSelectedIds = new Set();
let adminUserSearchQuery = "";

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("saveState failed:", e);
  }
}

async function syncPathToCloud(path, value) {
  if (!ensureFirebaseInit() || !firebaseDbInstance) return;
  try {
    await firebaseDbInstance.ref(path).set(value);
    pendingCloudSync = false;
  } catch (err) {
    pendingCloudSync = true;
    console.warn(`Cloud sync failed for ${path}:`, err?.message || err);
  }
}

function syncSongsToCloud() {
  const map = {};
  const uniqueSongs = dedupeSongsById(state.songs);
  uniqueSongs.forEach((s, idx) => { map[s.id] = { ...s, order: idx }; });
  return syncPathToCloud("songs", map);
}
function syncUsersToCloud() {
  const map = {};
  state.users.forEach(u => { if (u.uid) map[u.uid] = u; });
  return syncPathToCloud("users", map);
}
function syncDeletedUsersToCloud() {
  const map = {};
  state.deletedUsers.forEach(u => { if (u.uid) map[u.uid] = u; });
  return syncPathToCloud("deletedUsers", map);
}
function syncBannedUidsToCloud() { return syncPathToCloud("bannedUids", state.bannedUids); }
function syncAppealsToCloud() { return syncPathToCloud("appeals", state.appeals); }
function syncAppealCooldownsToCloud() { return syncPathToCloud("appealCooldowns", state.appealCooldowns); }
function syncSuggestionsToCloud() { return syncPathToCloud("suggestions", state.suggestions); }
function syncReportsToCloud() { return syncPathToCloud("reports", state.reports); }
function syncLogsToCloud() { return syncPathToCloud("logs", state.logs.slice(0, 80)); }

async function flushOfflineQueue() {
  if (!navigator.onLine || !ensureFirebaseInit() || !firebaseDbInstance) return;
  if (!pendingCloudSync) return;
  await Promise.all([
    syncSongsToCloud(),
    syncUsersToCloud(),
    syncAppealsToCloud(),
    syncSuggestionsToCloud(),
    syncReportsToCloud(),
    syncPathToCloud("announcement", state.announcement || ""),
    syncPathToCloud("featuredSongId", state.featuredSongId || "")
  ]);
  pendingCloudSync = false;
  showToast("Offline changes synced to cloud!", "success");
}

async function syncUserPrefsToCloud() {
  const me = getCurrentUser();
  if (!me?.uid || !ensureFirebaseInit() || !firebaseDbInstance) return;
  try {
    await firebaseDbInstance.ref(`userPrefs/${me.uid}`).update({
      favorites: state.favorites,
      recentIds: state.recentIds,
      searchHistory: state.searchHistory,
      lastSeenNotifs: state.lastSeenNotifs || "",
      streakCount: state.streakCount || 1,
      lastStreakDate: state.lastStreakDate || "",
      updatedAt: Date.now()
    });
  } catch {}
}

async function loadUserPrefsFromCloud(uid) {
  if (!ensureFirebaseInit() || !firebaseDbInstance || !uid) return;
  const snap = await firebaseDbInstance.ref(`userPrefs/${uid}`).once("value").catch(() => null);
  const val = snap?.val();
  if (!val) return;
  if (Array.isArray(val.favorites)) state.favorites = val.favorites;
  if (Array.isArray(val.recentIds)) state.recentIds = val.recentIds;
  if (Array.isArray(val.searchHistory)) state.searchHistory = val.searchHistory;
  if (typeof val.lastSeenNotifs === "string") state.lastSeenNotifs = val.lastSeenNotifs;
  if (typeof val.streakCount === "number") state.streakCount = val.streakCount;
  if (typeof val.lastStreakDate === "string") state.lastStreakDate = val.lastStreakDate;
  saveState();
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
      return { ...song, title: song.title || src.title, artist: song.artist || src.artist, lyrics: mergedLyrics, notes: mergedNotes };
    });
    bundled.forEach(src => {
      if (src?.id && !state.songs.some(s => s.id === src.id)) {
        state.songs.push({ id: src.id, title: src.title || "Untitled", artist: src.artist || "Unknown", lyrics: src.lyrics || "", notes: src.notes || {} });
        changed = true;
      }
    });
    if (changed) saveState();
  } catch {}
}

function detectSystemTheme() {
  try {
    return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  } catch { return "dark"; }
}

function updateStreakOnOpen() {
  const today = dateKeyLocal(Date.now());
  const last = state.lastStreakDate || "";
  if (last === today) return;
  if (last) {
    const lastDate = new Date(last + "T00:00:00");
    const todayDate = new Date(today + "T00:00:00");
    const diffDays = Math.round((todayDate - lastDate) / (24 * 60 * 60 * 1000));
    if (diffDays === 1) state.streakCount = (state.streakCount || 1) + 1;
    else state.streakCount = 1;
  } else {
    state.streakCount = 1;
  }
  state.lastStreakDate = today;
  saveState();
  if (state.sessionUser?.uid) syncUserPrefsToCloud();
}

async function initState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try { state = { ...state, ...JSON.parse(saved) }; } catch {}
  }
  state.users ??= [];
  state.deletedUsers ??= [];
  state.bannedUids ??= [];
  state.appeals ??= [];
  state.appealCooldowns ??= {};
  state.suggestions ??= [];
  state.reports ??= [];
  state.favorites ??= [];
  state.logs ??= [];
  state.recentIds ??= [];
  state.searchHistory ??= [];
  state.suggestTimestamps ??= {};
  state.lyricsFontSize ??= 16;
  state.lastSeenNotifs ??= "";
  state.streakCount ??= 1;
  state.lastStreakDate ??= "";
  if (!Array.isArray(state.songs) || !state.songs.length) state.songs = DEFAULT_SONGS;
  state.songs = dedupeSongsById(state.songs);

  updateStreakOnOpen();

  if (state.sessionUser && state.sessionLoginAt) {
    if (Date.now() - state.sessionLoginAt > AUTH_RULES.SESSION_TTL_MS) {
      state.sessionUser = null;
      saveState();
    }
  }

  if (!state.themeManual) state.theme = detectSystemTheme();

  const hasOldUsers = state.users.some(u => !u.uid);
  if (hasOldUsers) {
    state.users = state.users.filter(u => u.uid);
    saveState();
    await syncUsersToCloud();
  }

  await hydrateLyricsFromRepo();
  applyAppearance();
  renderSkeletonWhileLoading();
  renderAll();
  initFirebaseAuthBridge();
  initCloudLiveSync();
  initNetworkStatus();
  initKeyboardShortcuts();
  initSystemThemeListener();
  initServiceWorker();
  initBackButtonHandler();

  if (!state.tourSeen) {
    state.tourSeen = true;
    saveState();
    setTimeout(() => openModal("modal-tour"), 700);
  }
}

function initServiceWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function armExitGuard() {
  try { history.pushState({ lyricnote: "guard" }, "", location.href); } catch {}
}

function initBackButtonHandler() {
  try {
    history.replaceState({ lyricnote: "home" }, "", location.href);
    history.pushState({ lyricnote: "guard" }, "", location.href);
  } catch {}

  window.addEventListener("popstate", () => {
    const anyOpen = document.querySelector(".modal:not(.hidden)");
    if (anyOpen) {
      closeAllModals(true);
      armExitGuard();
      return;
    }
    if (!exitArmed) {
      exitArmed = true;
      armExitGuard();
      showToast("Press back again to exit", "info", 2000);
      clearTimeout(exitTimer);
      exitTimer = setTimeout(() => { exitArmed = false; }, 2000);
    } else {
      exitArmed = false;
      clearTimeout(exitTimer);
      history.back();
    }
  });
}

function renderSkeletonWhileLoading() {
  const container = document.getElementById("song-list-container");
  if (!container) return;
  container.innerHTML = `
    <div class="track-list-header"><span>Library</span><span>Loading...</span></div>
    <div class="song-list-frame">
      ${Array.from({ length: 5 }).map(() => `<div class="skeleton-row"></div>`).join("")}
    </div>`;
}

function applyAppearance() {
  document.body.classList.toggle("light-theme", state.theme === "light");
  document.body.classList.toggle("glass-on", state.glass !== false);
  document.body.classList.toggle("high-contrast", Boolean(state.highContrast));
  document.documentElement.style.setProperty("--accent", state.accent);
  const bgs = {
    default: "",
    aurora: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
    plum: "linear-gradient(135deg,#1a1025,#301934)",
    slate: "linear-gradient(135deg,#111827,#1f2937)"
  };
  document.body.style.background = bgs[state.bgPreset] || "";
  const lyricsEl = document.getElementById("view-song-lyrics");
  if (lyricsEl) lyricsEl.style.fontSize = `${state.lyricsFontSize || 16}px`;
  const glassCb = document.getElementById("toggle-glass");
  if (glassCb) glassCb.checked = state.glass !== false;
  const contrastCb = document.getElementById("toggle-contrast");
  if (contrastCb) contrastCb.checked = Boolean(state.highContrast);
  const colorPicker = document.getElementById("custom-accent-picker");
  if (colorPicker && state.accent) colorPicker.value = state.accent;
}

function getCurrentUser() {
  if (!state.sessionUser) return null;
  if (state.bannedUids.includes(state.sessionUser.uid)) return null;
  const matched = state.users.find(u => u.uid === state.sessionUser.uid);
  if (matched?.banned) return null;
  return matched || { ...state.sessionUser, permissions: defaultPermissions(state.sessionUser.role || "user") };
}

function computeMostWantedRequests() {
  const reqs = state.suggestions.filter(s => s.type === "Song Request" && s.status === "Pending");
  const map = new Map();
  reqs.forEach(r => {
    const key = (r.message || "").trim().toLowerCase();
    if (!key) return;
    if (!map.has(key)) map.set(key, { message: r.message.trim(), count: 0, ids: [] });
    const item = map.get(key);
    item.count++;
    item.ids.push(r.id);
  });
  return [...map.values()].sort((a, b) => b.count - a.count).slice(0, 3);
}

function computeMemories() {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;
  const memories = [];
  state.songs.forEach(s => {
    const ts = songTimestamp(s.id);
    if (!ts) return;
    const diffDays = Math.round((now - ts) / dayMs);
    if (diffDays === 30 || diffDays === 365) {
      memories.push({
        type: diffDays === 365 ? "1 year ago" : "1 month ago",
        song: s
      });
    }
  });
  return memories;
}

function renderAll() {
  const user = getCurrentUser();
  const canSongs = hasPermission(user, "manageSongs");
  const canAdminConsole = user && (user.role === "main-admin" || hasPermission(user, "manageApprovals") || hasPermission(user, "manageAdmins"));

  document.getElementById("btn-auth").textContent = user ? `Logout (${user.username})` : "Login";
  document.getElementById("btn-add-song").classList.toggle("hidden", !canSongs);
  document.getElementById("btn-admin-panel").classList.toggle("hidden", !canAdminConsole);
  document.getElementById("btn-notifications")?.classList.toggle("hidden", !user);
  document.getElementById("btn-suggest")?.classList.toggle("hidden", !user);
  document.getElementById("btn-digest")?.classList.toggle("hidden", !user);
  const profileBtn = document.getElementById("btn-profile");
  profileBtn?.classList.toggle("hidden", !user);
  if (user) {
    const avatar = document.getElementById("topbar-avatar");
    const uname = document.getElementById("topbar-username");
    if (avatar) { avatar.textContent = initialsOf(user.username); avatar.style.background = avatarColor(user.username); avatar.classList.remove("hidden"); }
    if (uname) uname.textContent = user.username;
  }

  // Guest limit pill
  const guestPill = document.getElementById("guest-limit-pill");
  if (guestPill) {
    if (!user) {
      const seen = getGuestSeenIds();
      guestPill.textContent = `Guest: ${seen.length}/${GUEST_MAX_SONGS} free`;
      guestPill.classList.remove("hidden");
    } else {
      guestPill.classList.add("hidden");
    }
  }

  const pendingAppeals = state.appeals.filter(a => a.status === "Pending").length;
  const pendingReports = state.reports.filter(r => r.status === "Pending").length;
  const unreadSuggestions = state.suggestions.filter(s => s.status === "Pending").length;
  const totalBadge = pendingAppeals + unreadSuggestions + pendingReports;
  const badge = document.getElementById("inbox-badge");
  badge.textContent = totalBadge;
  badge.classList.toggle("hidden", totalBadge === 0);

  const sugBadge = document.getElementById("sug-badge");
  if (sugBadge) {
    sugBadge.textContent = unreadSuggestions;
    sugBadge.classList.toggle("hidden", unreadSuggestions === 0);
  }
  const appealBadge = document.getElementById("appeal-badge");
  if (appealBadge) {
    appealBadge.textContent = pendingAppeals;
    appealBadge.classList.toggle("hidden", pendingAppeals === 0);
  }

  const notifKey = `${state.announcement || ""}|${state.featuredSongId || ""}`;
  const notifCount = (notifKey !== (state.lastSeenNotifs || "") && notifKey !== "|") ? 1 : 0;
  const notifBadge = document.getElementById("notif-badge");
  if (notifBadge) {
    notifBadge.textContent = notifCount;
    notifBadge.classList.toggle("hidden", notifCount === 0);
  }

  const banner = document.getElementById("announcement-banner");
  if (state.announcement) {
    document.getElementById("announcement-text").textContent = state.announcement;
    banner.classList.remove("hidden");
  } else {
    banner.classList.add("hidden");
  }

  const featuredSec = document.getElementById("featured-banner");
  const featuredSong = state.songs.find(s => s.id === state.featuredSongId);
  if (featuredSong) {
    document.getElementById("featured-title").textContent = featuredSong.title;
    document.getElementById("featured-artist").textContent = `— ${featuredSong.artist}`;
    featuredSec.classList.remove("hidden");
  } else {
    featuredSec.classList.add("hidden");
  }

  const memBanner = document.getElementById("memories-banner");
  const memories = computeMemories();
  if (memBanner) {
    if (memories.length) {
      document.getElementById("memories-text").textContent = `📅 On This Day: "${memories[0].song.title}" (${memories[0].type})`;
      memBanner.classList.remove("hidden");
    } else {
      memBanner.classList.add("hidden");
    }
  }

  const mwBox = document.getElementById("most-wanted-box");
  const wanted = computeMostWantedRequests();
  if (mwBox) {
    if (wanted.length) {
      mwBox.innerHTML = `<span class="muted small">🗳️ Most Wanted:</span> ` + wanted.map(w =>
        `<span class="wanted-pill">${escapeHtml(w.message)} (${w.count})</span>`
      ).join("");
      mwBox.classList.remove("hidden");
    } else {
      mwBox.classList.add("hidden");
    }
  }

  const filterBar = document.getElementById("artist-filter-bar");
  if (activeArtistFilter) {
    document.getElementById("active-artist-name").textContent = activeArtistFilter;
    filterBar.classList.remove("hidden");
  } else {
    filterBar.classList.add("hidden");
  }

  const bulkBar = document.getElementById("bulk-actions-bar");
  if (bulkBar) {
    bulkBar.classList.toggle("hidden", !user);
    document.getElementById("bulk-selected-count").textContent = `${bulkSelectedIds.size} selected`;
    const delBtn = document.getElementById("btn-bulk-delete");
    if (delBtn) delBtn.classList.toggle("hidden", !canSongs);
  }

  syncFilterChipsUI();
  syncAZJumpOptions();
  renderRecentStrip();
  renderSongList();
}

function syncAZJumpOptions() {
  const sel = document.getElementById("az-jump-select");
  if (!sel) return;
  const letters = new Set();
  state.songs.forEach(s => {
    const ch = (s.title || "").trim().charAt(0).toUpperCase();
    if (ch && /[A-Z]/.test(ch)) letters.add(ch);
  });
  const sorted = [...letters].sort();
  const current = sel.value;
  sel.innerHTML = `<option value="">A-Z Jump</option>` + sorted.map(l => `<option value="${l}">${l}</option>`).join("");
  if (sorted.includes(current)) sel.value = current;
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

function highlightMatch(text, q) {
  const safe = escapeHtml(text);
  if (!q) return safe;
  const escQ = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return safe.replace(new RegExp(`(${escQ})`, "ig"), `<mark class="search-hit">$1</mark>`);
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
    recent: (a, b) => songTimestamp(b.id) - songTimestamp(a.id),
    trending: (a, b) => (b.views || 0) - (a.views || 0)
  };
  list = [...list].sort(sorters[activeSort] || sorters.az);

  const countText = `${list.length} ${list.length === 1 ? "track" : "tracks"}`;
  const user = getCurrentUser();
  const guestSeen = user ? [] : getGuestSeenIds();

  if (!list.length) {
    container.innerHTML = `
      <div class="track-list-header"><span>Library</span><span>${countText}</span></div>
      <div class="song-list-frame">
        <div class="empty-library">
          <div class="empty-icon">🎵</div>
          <div class="empty-title">No tracks found</div>
          <div class="empty-sub">Try changing filters or adding a new song.</div>
        </div>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="track-list-header"><span>Library</span><span>${countText}</span></div>
    <div class="song-list-frame" role="list">
      ${list.map(song => {
        const snippet = findSnippet(song, q);
        const views = song.views || 0;
        const isChecked = bulkSelectedIds.has(song.id);
        const hasVideo = Boolean(extractYouTubeId(song.youtubeUrl));
        const isLocked = !user && guestSeen.length >= GUEST_MAX_SONGS && !guestSeen.includes(song.id);
        return `
        <div class="song-row" role="listitem" data-id="${song.id}" draggable="true" tabindex="0">
          <label class="bulk-check-wrap" onclick="event.stopPropagation()">
            <input type="checkbox" class="bulk-check" data-bulk-id="${song.id}" ${isChecked ? "checked" : ""} />
          </label>
          <div class="song-meta-stack">
            <span class="song-title">${isLocked ? "🔒 " : (hasVideo ? `<span class="video-dot" title="YouTube video available">▶️</span> ` : "")}${highlightMatch(song.title, q)}</span>
            <span class="song-artist" data-artist="${escapeHtml(song.artist)}" title="Open artist view">${highlightMatch(song.artist, q)}</span>
            ${snippet ? `<span class="search-snippet">${highlightMatch(snippet, q)}</span>` : ""}
          </div>
          ${views ? `<span class="song-views" title="Views">🔥 ${views}</span>` : ""}
        </div>`;
      }).join("")}
    </div>`;

  const canReorder = hasPermission(getCurrentUser(), "manageSongs") && !q && !activeArtistFilter && activeSort === "az" && !activeFilters.annotated && !activeFilters.pinned && !activeFilters.hasLyrics;

  container.querySelectorAll(".bulk-check").forEach(cb => {
    cb.addEventListener("change", () => {
      const id = cb.dataset.bulkId;
      if (cb.checked) bulkSelectedIds.add(id); else bulkSelectedIds.delete(id);
      renderAll();
    });
  });

  container.querySelectorAll(".song-row[data-id]").forEach(row => {
    row.addEventListener("click", (e) => {
      const artistEl = e.target.closest(".song-artist");
      if (artistEl) {
        e.stopPropagation();
        openArtistModal(artistEl.dataset.artist);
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

function openArtistModal(artistName) {
  const songs = state.songs.filter(s => s.artist === artistName);
  document.getElementById("artist-modal-name").textContent = artistName;
  document.getElementById("artist-modal-count").textContent = `${songs.length} ${songs.length === 1 ? "track" : "tracks"}`;
  const listEl = document.getElementById("artist-songs-list");
  listEl.innerHTML = songs.length
    ? songs.map(s => `
        <button class="recent-pill" data-artist-song="${s.id}" style="text-align:left; width:100%;">
          <strong>${escapeHtml(s.title)}</strong> ${s.views ? `• 🔥 ${s.views}` : ""}
        </button>`).join("")
    : `<p class="muted">No songs found.</p>`;
  listEl.querySelectorAll("[data-artist-song]").forEach(btn => btn.onclick = () => {
    closeAllModals(true);
    openSong(btn.dataset.artistSong);
  });
  openModal("modal-artist");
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
  lyricsEl.style.fontSize = `${state.lyricsFontSize || 16}px`;

  lyricsEl.innerHTML = lines.map((line, idx) => {
    const trimmed = line.trim();
    const note = song.notes?.[trimmed];
    const selected = selectedLineIndices.includes(idx) ? "selected-line" : "";
    const reactions = (song.reactions && song.reactions[trimmed]) || {};
    const rBtns = note ? `
      <span class="reaction-row" onclick="event.stopPropagation()">
        ${["❤️", "🔥", "👍"].map(emo => `
          <button class="reaction-btn" data-react-line="${escapeHtml(trimmed)}" data-react-emoji="${emo}" title="React ${emo}">
            ${emo} ${reactions[emo] ? reactions[emo] : ""}
          </button>`).join("")}
        <button class="reaction-btn" data-report-line="${escapeHtml(trimmed)}" title="Report annotation">🚩</button>
      </span>` : "";

    if (note) {
      return `<div class="lyric-line annotated ${selected}" data-idx="${idx}" data-line="${escapeHtml(line)}" data-note="${escapeHtml(note)}">
        <span class="lyric-text">${escapeHtml(line)}</span>${rBtns}
      </div>`;
    }
    return `<div class="lyric-line ${selected}" data-idx="${idx}" data-line="${escapeHtml(line)}"><span class="lyric-text">${escapeHtml(line) || "&nbsp;"}</span></div>`;
  }).join("");

  lyricsEl.querySelectorAll(".reaction-btn[data-react-line]").forEach(btn => {
    btn.addEventListener("click", async (e) => {
      e.stopPropagation();
      const me = getCurrentUser();
      if (!me) return showToast("Login to react!", "warn");
      const lineKey = btn.dataset.reactLine;
      const emoji = btn.dataset.reactEmoji;
      song.reactions = song.reactions || {};
      song.reactions[lineKey] = song.reactions[lineKey] || {};
      song.reactions[lineKey][emoji] = (song.reactions[lineKey][emoji] || 0) + 1;
      saveState();
      await syncSongsToCloud();
      renderSongLyrics(song);
    });
  });

  lyricsEl.querySelectorAll("[data-report-line]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      reportTarget = { type: "annotation", songId: song.id, line: btn.dataset.reportLine };
      document.getElementById("report-target-label").textContent = `Reporting annotation on: "${song.title}"`;
      document.getElementById("report-reason").value = "";
      openModal("modal-report");
    });
  });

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
          if (selectedLineIndices.length >= 4) { showToast("You can select up to 4 lines for a share card.", "warn"); return; }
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

function renderSongVideo(song) {
  const section = document.getElementById("song-video-section");
  const container = document.getElementById("song-video-container");
  const linkEl = document.getElementById("song-video-link");
  if (!section || !container) return;
  const ytId = extractYouTubeId(song.youtubeUrl || "");
  if (!ytId) {
    section.classList.add("hidden");
    container.innerHTML = "";
    return;
  }
  section.classList.remove("hidden");
  linkEl.href = `https://www.youtube.com/watch?v=${ytId}`;
  container.innerHTML = `<iframe src="https://www.youtube.com/embed/${ytId}" title="Official Video" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen loading="lazy"></iframe>`;
}

function stopAutoScroll() {
  if (autoScrollTimer) { clearInterval(autoScrollTimer); autoScrollTimer = null; }
  document.getElementById("btn-autoscroll")?.classList.remove("active");
}

function toggleAutoScroll() {
  const body = document.getElementById("song-view-body");
  const card = body?.closest(".modal-card");
  if (!body && !card) return;

  if (autoScrollTimer) {
    stopAutoScroll();
    return;
  }
  document.getElementById("btn-autoscroll")?.classList.add("active");
  autoScrollTimer = setInterval(() => {
    const target = card || body;
    if (target.scrollHeight > target.clientHeight) {
      target.scrollTop += 1.5;
      if (target.scrollTop + target.clientHeight >= target.scrollHeight - 1) {
        stopAutoScroll();
      }
    }
  }, 35);
}

async function openSong(id) {
  const song = state.songs.find(s => s.id === id);
  if (!song) return;

  // Guest Limit Check (2 unique songs max)
  const me = getCurrentUser();
  if (!me) {
    const seen = getGuestSeenIds();
    if (!seen.includes(id) && seen.length >= GUEST_MAX_SONGS) {
      openModal("modal-guest-limit");
      return;
    }
    if (!seen.includes(id)) {
      seen.push(id);
      saveGuestSeenIds(seen);
      renderAll();
    }
  }

  currentSongId = id;
  lineSelectMode = false;
  selectedLineIndices = [];
  stopAutoScroll();
  updateSelectionToolbar();

  song.views = (song.views || 0) + 1;
  syncSongsToCloud();

  state.recentIds = [id, ...state.recentIds.filter(x => x !== id)].slice(0, 6);
  saveState();
  syncUserPrefsToCloud();
  renderRecentStrip();

  document.getElementById("view-song-title").textContent = song.title;
  document.getElementById("view-song-artist").textContent = song.artist;

  const pinBtn = document.getElementById("btn-pin-song");
  if (pinBtn) pinBtn.textContent = state.favorites.includes(id) ? "Pinned" : "Pin";

  const canEdit = hasPermission(getCurrentUser(), "manageSongs");
  document.getElementById("btn-edit-song").classList.toggle("hidden", !canEdit);
  document.getElementById("btn-delete-song").classList.toggle("hidden", !canEdit);

  renderSongLyrics(song);
  renderSongVideo(song);
  openModal("modal-song-view");
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;
  modal.classList.remove("hidden");
  if (id === "modal-auth") injectGoogleSignInButton(modal);
  if (!modalHistoryOpen) {
    try { history.pushState({ lyricnote: "modal", modalId: id }, "", location.href); } catch {}
    modalHistoryOpen = true;
  }
}

function closeAllModals(fromPopstate = false) {
  document.querySelectorAll(".modal").forEach(m => m.classList.add("hidden"));
  document.getElementById("note-popover")?.classList.add("hidden");
  document.getElementById("more-menu-dropdown")?.classList.add("hidden");
  stopAutoScroll();
  document.getElementById("search-history-dropdown")?.classList.add("hidden");
  const videoBox = document.getElementById("song-video-container");
  if (videoBox) videoBox.innerHTML = "";
  if (!fromPopstate && modalHistoryOpen) {
    modalHistoryOpen = false;
  }
}

document.querySelectorAll(".close-modal").forEach(btn => btn.onclick = () => closeAllModals(false));

document.getElementById("btn-guest-login")?.addEventListener("click", () => {
  closeAllModals(false);
  openModal("modal-auth");
});

document.getElementById("btn-more-menu")?.addEventListener("click", (e) => {
  e.stopPropagation();
  document.getElementById("more-menu-dropdown")?.classList.toggle("hidden");
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".more-menu-wrap")) {
    document.getElementById("more-menu-dropdown")?.classList.add("hidden");
  }
});

let searchTimer = null;
document.getElementById("search-input").addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(renderSongList, 150);
});

document.getElementById("search-input").addEventListener("focus", () => {
  const dd = document.getElementById("search-history-dropdown");
  if (!dd || !state.searchHistory.length) return;
  dd.innerHTML = state.searchHistory.slice(0, 6).map(q =>
    `<button type="button" class="search-history-item" data-hist="${escapeHtml(q)}">🔍 ${escapeHtml(q)}</button>`
  ).join("");
  dd.querySelectorAll("[data-hist]").forEach(b => b.onclick = () => {
    document.getElementById("search-input").value = b.dataset.hist;
    dd.classList.add("hidden");
    renderSongList();
  });
  dd.classList.remove("hidden");
});

document.getElementById("search-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    const val = e.target.value.trim();
    if (val) {
      state.searchHistory = [val, ...state.searchHistory.filter(x => x !== val)].slice(0, 8);
      saveState();
      syncUserPrefsToCloud();
    }
    document.getElementById("search-history-dropdown")?.classList.add("hidden");
  }
});

document.querySelectorAll(".filter-chip").forEach(chip => {
  chip.onclick = () => {
    const f = chip.dataset.filter;
    if (f === "all") activeFilters = { annotated: false, pinned: false, hasLyrics: false };
    else activeFilters[f] = !activeFilters[f];
    syncFilterChipsUI();
    renderSongList();
  };
});

document.getElementById("sort-select").onchange = (e) => {
  activeSort = e.target.value;
  renderSongList();
};

document.getElementById("az-jump-select").onchange = (e) => {
  const letter = e.target.value;
  if (!letter) return;
  const q = letter.toLowerCase();
  const target = state.songs
    .filter(s => (s.title || "").trim().toLowerCase().startsWith(q))
    .sort((a, b) => a.title.localeCompare(b.title))[0];
  if (target) {
    const row = document.querySelector(`.song-row[data-id="${target.id}"]`);
    if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
    else showToast(`No visible song starting with ${letter} under current filter.`, "info");
  }
};

document.getElementById("btn-random-song").onclick = () => {
  if (!state.songs.length) return;
  const random = state.songs[Math.floor(Math.random() * state.songs.length)];
  document.getElementById("more-menu-dropdown")?.classList.add("hidden");
  openSong(random.id);
};

document.getElementById("btn-open-featured")?.addEventListener("click", () => {
  if (state.featuredSongId) openSong(state.featuredSongId);
});

document.getElementById("btn-open-memories")?.addEventListener("click", () => {
  const list = document.getElementById("memories-list");
  const memories = computeMemories();
  list.innerHTML = memories.length
    ? memories.map(m => `
        <div class="admin-card">
          <span class="muted small">${escapeHtml(m.type)}</span>
          <div><strong>${escapeHtml(m.song.title)}</strong> — ${escapeHtml(m.song.artist)}</div>
          <button class="btn-primary" data-mem-open="${m.song.id}" style="margin-top:8px;">Open Song</button>
        </div>`).join("")
    : `<p class="muted">No memories from 1 month / 1 year ago today.</p>`;
  list.querySelectorAll("[data-mem-open]").forEach(b => b.onclick = () => {
    closeAllModals(true);
    openSong(b.dataset.memOpen);
  });
  openModal("modal-memories");
});

document.getElementById("btn-digest")?.addEventListener("click", () => {
  document.getElementById("more-menu-dropdown")?.classList.add("hidden");
  const now = Date.now();
  const weekMs = 7 * 24 * 60 * 60 * 1000;
  const newSongs = state.songs.filter(s => (now - songTimestamp(s.id)) < weekMs && songTimestamp(s.id) > 0);
  const topViewed = [...state.songs].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 3);
  const me = getCurrentUser();
  const mySuggestions = state.suggestions.filter(s => s.username === me?.username);
  const el = document.getElementById("digest-content");
  el.innerHTML = `
    <div class="admin-card">
      <strong>🔥 Your Streak</strong>
      <p>${state.streakCount || 1} day${(state.streakCount || 1) === 1 ? "" : "s"} in a row! Keep it up.</p>
    </div>
    <div class="admin-card">
      <strong>🎵 New This Week</strong>
      <p>${newSongs.length} song${newSongs.length === 1 ? "" : "s"} added in last 7 days.</p>
    </div>
    <div class="admin-card">
      <strong>🔥 Top Viewed Songs</strong>
      ${topViewed.map(s => `<div class="small" style="margin-top:4px;">• ${escapeHtml(s.title)} (${s.views || 0} views)</div>`).join("")}
    </div>
    <div class="admin-card">
      <strong>💡 Your Suggestions</strong>
      <p>${mySuggestions.length} submitted (${mySuggestions.filter(s => s.status === "Pending").length} pending).</p>
    </div>`;
  openModal("modal-digest");
});

document.getElementById("btn-bulk-clear")?.addEventListener("click", () => {
  bulkSelectedIds.clear();
  renderAll();
});
document.getElementById("btn-bulk-pin")?.addEventListener("click", async () => {
  if (!bulkSelectedIds.size) return showToast("Select songs first.", "warn");
  bulkSelectedIds.forEach(id => { if (!state.favorites.includes(id)) state.favorites.unshift(id); });
  saveState();
  await syncUserPrefsToCloud();
  showToast(`Pinned ${bulkSelectedIds.size} songs!`, "success");
  bulkSelectedIds.clear();
  renderAll();
});
document.getElementById("btn-bulk-delete")?.addEventListener("click", async () => {
  if (!bulkSelectedIds.size) return;
  if (!confirm(`Delete ${bulkSelectedIds.size} selected songs?`)) return;
  state.songs = state.songs.filter(s => !bulkSelectedIds.has(s.id));
  state.favorites = state.favorites.filter(id => !bulkSelectedIds.has(id));
  addLog(`Bulk deleted ${bulkSelectedIds.size} songs`);
  bulkSelectedIds.clear();
  saveState();
  await syncSongsToCloud();
  renderAll();
  showToast("Selected songs deleted.", "info");
});

document.getElementById("clear-artist-filter").onclick = () => { activeArtistFilter = null; renderAll(); };
document.getElementById("dismiss-announcement").onclick = () => document.getElementById("announcement-banner").classList.add("hidden");

document.getElementById("btn-theme").onclick = () => {
  state.themeManual = true;
  state.theme = state.theme === "dark" ? "light" : "dark";
  applyAppearance();
  saveState();
  document.getElementById("more-menu-dropdown")?.classList.add("hidden");
};

document.getElementById("btn-backup").onclick = () => {
  document.getElementById("more-menu-dropdown")?.classList.add("hidden");
  openModal("modal-backup");
};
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
document.getElementById("custom-accent-picker")?.addEventListener("input", (e) => {
  state.accent = e.target.value;
  applyAppearance();
  saveState();
});
document.getElementById("toggle-glass")?.addEventListener("change", (e) => {
  state.glass = e.target.checked;
  applyAppearance();
  saveState();
});
document.getElementById("toggle-contrast")?.addEventListener("change", (e) => {
  state.highContrast = e.target.checked;
  applyAppearance();
  saveState();
});

function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
}

document.getElementById("btn-export-json").onclick = () => {
  downloadBlob(JSON.stringify(state, null, 2), "lyricnote-backup.json", "application/json");
  showToast("Backup exported!", "success");
};

document.getElementById("btn-export-csv")?.addEventListener("click", () => {
  const rows = [["Title", "Artist", "YouTube", "Views", "Annotated", "HasLyrics"]];
  state.songs.forEach(s => {
    rows.push([
      `"${(s.title || "").replace(/"/g, '""')}"`,
      `"${(s.artist || "").replace(/"/g, '""')}"`,
      `"${(s.youtubeUrl || "").replace(/"/g, '""')}"`,
      s.views || 0,
      Object.keys(s.notes || {}).length > 0 ? "Yes" : "No",
      (s.lyrics || "").trim() ? "Yes" : "No"
    ]);
  });
  downloadBlob(rows.map(r => r.join(",")).join("\n"), "lyricnote-songs.csv", "text/csv");
  showToast("Songs exported to CSV!", "success");
});

function parseCSVLine(line) {
  const out = [];
  let cur = "", inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQ && line[i + 1] === '"') { cur += '"'; i++; }
      else inQ = !inQ;
    } else if (ch === "," && !inQ) {
      out.push(cur); cur = "";
    } else cur += ch;
  }
  out.push(cur);
  return out;
}

document.getElementById("input-bulk-import")?.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const text = String(reader.result || "").trim();
      let imported = 0;
      if (text.startsWith("[") || text.startsWith("{")) {
        const parsed = JSON.parse(text);
        const arr = Array.isArray(parsed) ? parsed : (parsed.songs || []);
        arr.forEach(s => {
          if (!s?.title) return;
          state.songs.unshift({
            id: s.id || ("s_" + Date.now() + "_" + Math.floor(Math.random() * 999)),
            title: s.title,
            artist: s.artist || "Unknown",
            lyrics: s.lyrics || "",
            notes: s.notes || {},
            youtubeUrl: s.youtubeUrl || "",
            views: s.views || 0
          });
          imported++;
        });
      } else {
        const lines = text.split(/\r?\n/).filter(Boolean);
        const start = lines[0].toLowerCase().includes("title") ? 1 : 0;
        for (let i = start; i < lines.length; i++) {
          const cols = parseCSVLine(lines[i]);
          const title = (cols[0] || "").trim();
          const artist = (cols[1] || "").trim();
          const lyrics = (cols[2] || "").replace(/\\n/g, "\n").trim();
          if (!title) continue;
          state.songs.unshift({
            id: "s_" + Date.now() + "_" + i,
            title,
            artist: artist || "Unknown",
            lyrics,
            notes: {},
            youtubeUrl: "",
            views: 0
          });
          imported++;
        }
      }
      if (!imported) return showToast("No valid songs found in file.", "warn");
      state.songs = dedupeSongsById(state.songs);
      saveState();
      await syncSongsToCloud();
      renderAll();
      showToast(`Imported ${imported} songs!`, "success");
    } catch {
      showToast("Could not parse import file.", "error");
    }
  };
  reader.readAsText(file);
});

document.getElementById("input-import-json").onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    try {
      const parsed = JSON.parse(reader.result);
      state = { ...state, ...parsed, sessionUser: null };
      state.songs = dedupeSongsById(state.songs || []);
      saveState();
      await Promise.all([syncSongsToCloud(), syncUsersToCloud(), syncSuggestionsToCloud(), syncPathToCloud("announcement", state.announcement || "")]);
      applyAppearance();
      renderAll();
      showToast("Backup imported & synced to cloud!", "success");
    } catch { showToast("Invalid backup file.", "error"); }
  };
  reader.readAsText(file);
};

document.getElementById("btn-pin-song")?.addEventListener("click", () => {
  if (!currentSongId) return;
  if (state.favorites.includes(currentSongId)) state.favorites = state.favorites.filter(x => x !== currentSongId);
  else state.favorites.unshift(currentSongId);
  saveState();
  syncUserPrefsToCloud();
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

document.getElementById("btn-copy-lyrics")?.addEventListener("click", async () => {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song?.lyrics) return showToast("No lyrics to copy.", "warn");
  await navigator.clipboard?.writeText(song.lyrics).catch(() => {});
  showToast("Lyrics copied to clipboard!", "success");
});

document.getElementById("btn-text-minus")?.addEventListener("click", () => {
  state.lyricsFontSize = Math.max(12, (state.lyricsFontSize || 16) - 1);
  saveState();
  const lyricsEl = document.getElementById("view-song-lyrics");
  if (lyricsEl) lyricsEl.style.fontSize = `${state.lyricsFontSize}px`;
});
document.getElementById("btn-text-plus")?.addEventListener("click", () => {
  state.lyricsFontSize = Math.min(28, (state.lyricsFontSize || 16) + 1);
  saveState();
  const lyricsEl = document.getElementById("view-song-lyrics");
  if (lyricsEl) lyricsEl.style.fontSize = `${state.lyricsFontSize}px`;
});
document.getElementById("btn-autoscroll")?.addEventListener("click", toggleAutoScroll);

document.getElementById("btn-report-song")?.addEventListener("click", () => {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song) return;
  reportTarget = { type: "song", songId: song.id };
  document.getElementById("report-target-label").textContent = `Reporting song: "${song.title}"`;
  document.getElementById("report-reason").value = "";
  openModal("modal-report");
});

document.getElementById("form-report")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!reportTarget) return;
  const reason = document.getElementById("report-reason").value.trim();
  if (!reason) return;
  state.reports.unshift({
    id: "rep_" + Date.now(),
    ...reportTarget,
    reporter: getCurrentUser()?.username || "guest",
    reason,
    status: "Pending",
    createdAt: Date.now()
  });
  addLog(`Reported ${reportTarget.type} (${reportTarget.songId})`);
  saveState();
  await syncReportsToCloud();
  renderAll();
  closeAllModals(false);
  showToast("Report submitted to Admin.", "success");
});

function buildSharePayload(song, singleLine = false) {
  const lines = (song.lyrics || "").split("\n");
  if (!lineSelectMode) selectedLineIndices = [];
  if (selectedLineIndices.length) {
    const picked = selectedLineIndices.map(i => (lines[i] || "").trim()).filter(Boolean);
    const use = singleLine ? picked.slice(0, 1) : picked;
    const quote = use.join("\n") || song.title;
    const notes = use.map(l => song.notes?.[l]).filter(Boolean);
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

function openShareModalForCurrentSong(singleLine = false) {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song) return;
  const payload = buildSharePayload(song, singleLine);
  renderShareCardPreview(song, payload);
  document.querySelectorAll("[data-card-theme]").forEach(btn => {
    btn.onclick = () => { activeShareTheme = btn.dataset.cardTheme; renderShareCardPreview(song, payload); };
  });
  const dlBtn = document.getElementById("btn-download-share-png");
  if (dlBtn) {
    dlBtn.onclick = () => {
      const theme = SHARE_CARD_THEMES[activeShareTheme] || SHARE_CARD_THEMES.midnight;
      const canvas = document.createElement("canvas");
      canvas.width = 960; canvas.height = 960;
      const ctx = canvas.getContext("2d");
      const grad = ctx.createLinearGradient(0, 0, 960, 960);
      grad.addColorStop(0, theme.bgTop); grad.addColorStop(1, theme.bgBottom);
      ctx.fillStyle = grad; ctx.fillRect(0, 0, 960, 960);
      ctx.fillStyle = theme.accent; ctx.fillRect(72, 140, 8, 680);
      ctx.fillStyle = theme.text; ctx.font = "700 46px sans-serif"; ctx.fillText(song.title, 116, 205);
      ctx.fillStyle = theme.sub; ctx.font = "400 28px sans-serif"; ctx.fillText(song.artist, 116, 255);
      ctx.fillStyle = theme.text; ctx.font = "600 32px sans-serif";
      payload.quote.split("\n").slice(0, 4).forEach((ql, idx) => ctx.fillText(ql.slice(0, 46), 116, 370 + idx * 54));
      if (payload.noteText) { ctx.fillStyle = theme.sub; ctx.font = "400 25px sans-serif"; ctx.fillText(payload.noteText.slice(0, 72), 116, 630); }
      ctx.fillStyle = theme.sub; ctx.font = "600 20px sans-serif"; ctx.fillText(`LYRICNOTE • ${activeShareTheme.toUpperCase()}`, 116, 800);
      ctx.fillStyle = "rgba(255,255,255,0.35)";
      ctx.font = "500 18px sans-serif";
      ctx.fillText("Made with LyricNote", 116, 860);
      const a = document.createElement("a");
      a.download = `${song.title.toLowerCase().replace(/\s+/g, "-")}-${activeShareTheme}-card.png`;
      a.href = canvas.toDataURL("image/png"); a.click();
    };
  }
  openModal("modal-share");
}

document.getElementById("btn-share-card").onclick = () => openShareModalForCurrentSong(false);
document.getElementById("btn-share-selected")?.addEventListener("click", () => openShareModalForCurrentSong(false));
document.getElementById("btn-single-line-card")?.addEventListener("click", () => openShareModalForCurrentSong(true));

document.getElementById("btn-notifications")?.addEventListener("click", async () => {
  const list = document.getElementById("notifications-list");
  const items = [];
  if (state.announcement) items.push(`<div class="admin-card"><strong>📢 Announcement</strong><p>${escapeHtml(state.announcement)}</p></div>`);
  const feat = state.songs.find(s => s.id === state.featuredSongId);
  if (feat) items.push(`<div class="admin-card"><strong>✨ Song of the Day</strong><p>${escapeHtml(feat.title)} — ${escapeHtml(feat.artist)}</p></div>`);
  const memories = computeMemories();
  if (memories.length) items.push(`<div class="admin-card"><strong>📅 On This Day</strong><p>"${escapeHtml(memories[0].song.title)}" (${escapeHtml(memories[0].type)})</p></div>`);
  list.innerHTML = items.length ? items.join("") : `<p class="muted">No new notifications.</p>`;

  state.lastSeenNotifs = `${state.announcement || ""}|${state.featuredSongId || ""}`;
  saveState();
  syncUserPrefsToCloud();
  renderAll();
  openModal("modal-notifications");
});

document.getElementById("btn-profile")?.addEventListener("click", () => {
  const me = getCurrentUser();
  if (!me) return;
  document.getElementById("profile-current-username").textContent = me.username;
  const emailEl = document.getElementById("profile-email");
  if (emailEl) emailEl.textContent = me.email || "";
  const avatarEl = document.getElementById("profile-avatar");
  if (avatarEl) {
    avatarEl.textContent = initialsOf(me.username);
    avatarEl.style.background = avatarColor(me.username);
  }
  const statsEl = document.getElementById("profile-stats");
  if (statsEl) {
    const joined = me.createdAt ? new Date(me.createdAt).toLocaleDateString() : "—";
    statsEl.innerHTML = `
      <div class="stat-pill"><strong>🔥 ${state.streakCount || 1}</strong><span>Streak</span></div>
      <div class="stat-pill"><strong>${state.favorites.length}</strong><span>Pinned</span></div>
      <div class="stat-pill"><strong>${me.role || "user"}</strong><span>Role</span></div>
      <div class="stat-pill"><strong>${joined}</strong><span>Joined</span></div>`;
  }
  document.getElementById("input-new-username").value = me.username;
  const msg = document.getElementById("profile-msg");
  msg.classList.add("hidden"); msg.textContent = "";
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
  if (state.users.some(u => u.uid !== me.uid && (u.username || "").toLowerCase() === nextName.toLowerCase())) {
    return showProfileMsg("That username is already taken.");
  }
  const localUser = state.users.find(u => u.uid === me.uid);
  if (localUser) localUser.username = nextName;
  state.sessionUser.username = nextName;
  if (firebaseAuthInstance?.currentUser?.updateProfile) {
    await firebaseAuthInstance.currentUser.updateProfile({ displayName: nextName }).catch(() => {});
  }
  addLog(`Renamed "${me.username}" -> "${nextName}"`);
  saveState();
  await syncUsersToCloud();
  renderAll();
  closeAllModals(false);
  showToast(`Username updated to ${nextName}`, "success");
});

document.getElementById("btn-suggest")?.addEventListener("click", () => {
  document.getElementById("more-menu-dropdown")?.classList.add("hidden");
  const me = getCurrentUser();
  if (!me) return;
  const mine = state.suggestions.filter(s => s.username === me.username);
  const listEl = document.getElementById("my-suggestions-list");
  if (listEl) {
    listEl.innerHTML = mine.length
      ? mine.map(s =>
          `<div class="admin-card small"><strong>${escapeHtml(s.type)}</strong> (${escapeHtml(s.status)}): ${escapeHtml(s.message)}</div>`
        ).join("")
      : `<p class="muted small">No submissions yet.</p>`;
  }

  const reqListEl = document.getElementById("community-requests-list");
  if (reqListEl) {
    const songReqs = state.suggestions.filter(s => s.type === "Song Request" && s.status === "Pending");
    if (!songReqs.length) {
      reqListEl.innerHTML = `<p class="muted small">No pending song requests yet.</p>`;
    } else {
      reqListEl.innerHTML = songReqs.map(r => {
        const votes = Array.isArray(r.votes) ? r.votes : [];
        const voted = votes.includes(me.uid);
        return `
          <div class="admin-card small">
            <div class="admin-card-row">
              <span>${escapeHtml(r.message)} <span class="muted">(${escapeHtml(r.username)})</span></span>
              <button class="btn-ghost upvote-btn ${voted ? "voted" : ""}" data-upvote-id="${r.id}">
                ▲ ${votes.length}
              </button>
            </div>
          </div>`;
      }).join("");
      reqListEl.querySelectorAll("[data-upvote-id]").forEach(btn => {
        btn.onclick = async () => {
          const item = state.suggestions.find(x => x.id === btn.dataset.upvoteId);
          if (!item) return;
          item.votes = Array.isArray(item.votes) ? item.votes : [];
          if (item.votes.includes(me.uid)) {
            item.votes = item.votes.filter(uid => uid !== me.uid);
          } else {
            item.votes.push(me.uid);
          }
          saveState();
          await syncSuggestionsToCloud();
          renderAll();
          document.getElementById("btn-suggest")?.click();
        };
      });
    }
  }
  openModal("modal-suggest");
});

document.getElementById("form-suggest")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const me = getCurrentUser();
  if (!me) return;

  const now = Date.now();
  const arr = (state.suggestTimestamps[me.uid] || []).filter(t => now - t < AUTH_RULES.SUGGEST_RATE_WINDOW_MS);
  if (arr.length >= AUTH_RULES.SUGGEST_RATE_MAX) {
    return showToast("Suggestion limit reached (max 5/hour). Try later.", "warn");
  }
  arr.push(now);
  state.suggestTimestamps[me.uid] = arr;

  const btn = document.getElementById("btn-suggest-submit");
  setButtonLoading(btn, true, "Sending...");
  state.suggestions.unshift({
    id: "sug_" + Date.now(),
    username: me.username,
    type: document.getElementById("suggest-type").value,
    message: document.getElementById("suggest-message").value.trim(),
    status: "Pending",
    votes: [],
    createdAt: now
  });
  addLog(`Submitted ${document.getElementById("suggest-type").value} suggestion`);
  saveState();
  await syncSuggestionsToCloud();
  renderAll();
  e.target.reset();
  setButtonLoading(btn, false);
  closeAllModals(false);
  showToast("Suggestion sent to Admin!", "success");
});

document.getElementById("btn-add-song").onclick = () => {
  document.getElementById("song-form-title").textContent = "Add Song";
  document.getElementById("edit-song-id").value = "";
  document.getElementById("song-form").reset();
  openModal("modal-song-form");
};

document.getElementById("btn-edit-song").onclick = (e) => {
  e.preventDefault();
  e.stopPropagation();
  let song = state.songs.find(s => s.id === currentSongId);
  if (!song) {
    const titleText = document.getElementById("view-song-title")?.textContent?.trim();
    song = state.songs.find(s => (s.title || "").trim() === titleText);
  }
  if (!song) return showToast("Song not found to edit!", "error");

  currentSongId = song.id;
  document.getElementById("song-form-title").textContent = "Edit Song";
  document.getElementById("edit-song-id").value = song.id;
  document.getElementById("input-song-title").value = song.title || "";
  document.getElementById("input-song-artist").value = song.artist || "";
  document.getElementById("input-song-youtube").value = song.youtubeUrl || "";
  document.getElementById("input-song-lyrics").value = song.lyrics || "";
  document.getElementById("input-song-notes").value = Object.entries(song.notes || {})
    .map(([k, v]) => `${k} :: ${v}`)
    .join("\n");

  document.getElementById("modal-song-view")?.classList.add("hidden");
  openModal("modal-song-form");
};

document.getElementById("btn-delete-song").onclick = async () => {
  const song = state.songs.find(s => s.id === currentSongId);
  if (!song) return;
  if (!confirm(`Delete "${song.title}"?`)) return;
  lastDeletedSong = { ...song, _index: state.songs.findIndex(s => s.id === currentSongId) };
  state.songs = state.songs.filter(s => s.id !== currentSongId);
  state.favorites = state.favorites.filter(id => id !== currentSongId);
  addLog(`Deleted song "${song.title}"`);
  saveState();
  await syncSongsToCloud();
  closeAllModals(false);
  renderAll();
  showToast(`Deleted "${song.title}"`, "info");
};

document.getElementById("song-form").onsubmit = async (e) => {
  e.preventDefault();
  const btn = document.getElementById("btn-save-song");
  setButtonLoading(btn, true, "Saving...");
  const id = document.getElementById("edit-song-id").value;
  const title = document.getElementById("input-song-title").value.trim();
  const artist = document.getElementById("input-song-artist").value.trim();
  const youtubeUrl = document.getElementById("input-song-youtube").value.trim();
  const lyrics = document.getElementById("input-song-lyrics").value.trim();
  const notesRaw = document.getElementById("input-song-notes").value.trim();
  const notes = {};
  notesRaw.split("\n").forEach(line => {
    const [k, ...rest] = line.split("::");
    if (k && rest.length) notes[k.trim()] = rest.join("::").trim();
  });

  if (id) {
    const idx = state.songs.findIndex(x => x.id === id);
    if (idx !== -1) {
      state.songs[idx] = { ...state.songs[idx], title, artist, youtubeUrl, lyrics, notes };
      addLog(`Edited song "${title}"`);
    } else {
      state.songs.unshift({ id, title, artist, youtubeUrl, lyrics, notes, views: 0 });
      addLog(`Edited song "${title}"`);
    }
  } else {
    const dup = state.songs.find(
      s => (s.title || "").toLowerCase().trim() === title.toLowerCase() &&
           (s.artist || "").toLowerCase().trim() === artist.toLowerCase()
    );
    if (dup) {
      setButtonLoading(btn, false);
      showToast("Song with same title & artist already exists!", "warn");
      return;
    }
    state.songs.unshift({
      id: "s_" + Date.now() + "_" + Math.floor(Math.random() * 999),
      title, artist, youtubeUrl, lyrics, notes, views: 0
    });
    addLog(`Added song "${title}"`);
  }

  state.songs = dedupeSongsById(state.songs);
  saveState();
  await syncSongsToCloud();
  setButtonLoading(btn, false);
  closeAllModals(false);
  renderAll();
  showToast(id ? "Song updated!" : "Song added!", "success");
};

document.getElementById("btn-auth").onclick = async () => {
  if (state.sessionUser) {
    isSigningOutManually = true;
    if (firebaseAuthInstance?.signOut) await firebaseAuthInstance.signOut().catch(() => {});
    state.sessionUser = null;
    state.sessionLoginAt = 0;
    saveState();
    renderAll();
    setTimeout(() => { isSigningOutManually = false; }, 300);
    return;
  }
  document.getElementById("auth-message").classList.add("hidden");
  document.getElementById("auth-appeal-box").classList.add("hidden");
  openModal("modal-auth");
};

document.querySelectorAll("[data-auth-tab]").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("[data-auth-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    ["login", "signup", "forgot"].forEach(t => {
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

function roleForEmail(email) {
  return String(email || "").toLowerCase() === MAIN_ADMIN_EMAIL.toLowerCase() ? "main-admin" : "user";
}

async function ensureUserRecord(fbUser, username) {
  if (!ensureFirebaseInit() || !firebaseDbInstance) return null;
  const uid = fbUser.uid;
  const email = (fbUser.email || "").toLowerCase();
  const usersRef = firebaseDbInstance.ref("users");

  const snapAll = await usersRef.once("value").catch(() => null);
  const allVal = snapAll?.val();
  if (allVal) state.users = asArray(allVal);

  let record = state.users.find(u => u.uid === uid);

  if (!record && email) {
    const byEmail = state.users.find(u => (u.email || "").toLowerCase() === email);
    if (byEmail) {
      const oldUid = byEmail.uid;
      byEmail.uid = uid;
      byEmail.email = email;
      if (username) byEmail.username = username;
      if (roleForEmail(email) === "main-admin") {
        byEmail.role = "main-admin";
        byEmail.permissions = defaultPermissions("main-admin");
      }
      await firebaseDbInstance.ref(`users/${uid}`).set(byEmail).catch(() => {});
      if (oldUid && oldUid !== uid) {
        await firebaseDbInstance.ref(`users/${oldUid}`).remove().catch(() => {});
      }
      record = byEmail;
    }
  }

  if (!record) {
    const finalRole = roleForEmail(email);
    record = {
      uid,
      email,
      username: username || fbUser.displayName || email.split("@")[0] || "user",
      role: finalRole,
      banned: false,
      permissions: defaultPermissions(finalRole),
      createdAt: Date.now()
    };
    await firebaseDbInstance.ref(`users/${uid}`).set(record).catch(() => {});
    state.users.push(record);
  } else {
    record.email = email || record.email;
    if (username && record.username !== username) record.username = username;
    if (roleForEmail(email) === "main-admin" && record.role !== "main-admin") {
      record.role = "main-admin";
      record.permissions = defaultPermissions("main-admin");
    }
    await firebaseDbInstance.ref(`users/${uid}`).set(record).catch(() => {});
    if (!state.users.some(u => u.uid === uid)) state.users.push(record);
  }

  const map = {};
  state.users.forEach(u => { if (u.uid) map[u.uid] = u; });
  await firebaseDbInstance.ref("users").set(map).catch(() => {});

  saveState();
  return record;
}

document.getElementById("form-login").onsubmit = async (e) => {
  e.preventDefault();
  if (!ensureFirebaseInit() || !firebaseAuthInstance) return showAuthMsg("Firebase not initialized.");
  const btn = document.getElementById("btn-login-submit");
  setButtonLoading(btn, true, "Signing in...");

  const identifier = document.getElementById("login-email").value.trim();
  const pw = document.getElementById("login-password").value;
  let emailToUse = identifier;

  if (!identifier.includes("@")) {
    if (firebaseDbInstance) {
      const snap = await firebaseDbInstance.ref("users").once("value").catch(() => null);
      const val = snap?.val();
      if (val) state.users = asArray(val);
    }
    const lower = identifier.toLowerCase();
    let matched = state.users.find(u => (u.username || "").toLowerCase() === lower);
    if (!matched) matched = state.users.find(u => (u.email || "").toLowerCase().split("@")[0] === lower);
    if (!matched && lower === "admin") {
      matched = state.users.find(u => roleForEmail(u.email) === "main-admin");
    }
    if (!matched || !matched.email) {
      setButtonLoading(btn, false);
      return showAuthMsg("Username not found. Try entering your email instead.");
    }
    emailToUse = matched.email;
  }

  try {
    const cred = await firebaseAuthInstance.signInWithEmailAndPassword(emailToUse, pw);
    const fbUser = cred.user;

    if (state.bannedUids.includes(fbUser.uid)) {
      await firebaseAuthInstance.signOut();
      setButtonLoading(btn, false);
      document.getElementById("auth-appeal-box").classList.remove("hidden");
      return showAuthMsg("This account is banned. You can submit an appeal below.");
    }

    const record = await ensureUserRecord(fbUser);
    if (record?.banned) {
      await firebaseAuthInstance.signOut();
      setButtonLoading(btn, false);
      document.getElementById("auth-appeal-box").classList.remove("hidden");
      return showAuthMsg("This account is banned. You can submit an appeal below.");
    }

    state.sessionUser = {
      uid: fbUser.uid,
      email: fbUser.email || emailToUse,
      username: record?.username || (fbUser.email || emailToUse).split("@")[0],
      role: record?.role || "user"
    };
    state.sessionLoginAt = Date.now();
    if (record?.role === "main-admin") addLog("Main admin signed in");
    await loadUserPrefsFromCloud(fbUser.uid);
    saveState();
    e.target.reset();
    setButtonLoading(btn, false);
    closeAllModals(false);
    renderAll();
    showToast(`Welcome, ${state.sessionUser.username}!`, "success");
  } catch (err) {
    setButtonLoading(btn, false);
    showAuthMsg(friendlyAuthError(err));
  }
};

document.getElementById("form-signup").onsubmit = async (e) => {
  e.preventDefault();
  if (!ensureFirebaseInit() || !firebaseAuthInstance) return showAuthMsg("Firebase not initialized.");
  const btn = document.getElementById("btn-signup-submit");
  setButtonLoading(btn, true, "Creating...");

  const username = document.getElementById("signup-username").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  const pw = document.getElementById("signup-password").value;

  if (!/^[a-zA-Z0-9._-]{2,24}$/.test(username)) {
    setButtonLoading(btn, false);
    return showAuthMsg("Username: 2-24 letters, numbers, dots, underscores, or hyphens only.");
  }
  if (pw.length < 6) {
    setButtonLoading(btn, false);
    return showAuthMsg("Password must be at least 6 characters.");
  }

  if (firebaseDbInstance) {
    const snap = await firebaseDbInstance.ref("users").once("value").catch(() => null);
    const val = snap?.val();
    if (val) state.users = asArray(val);
  }
  if (state.users.some(u => (u.username || "").toLowerCase() === username.toLowerCase())) {
    setButtonLoading(btn, false);
    return showAuthMsg("That username is already taken.");
  }

  try {
    const cred = await firebaseAuthInstance.createUserWithEmailAndPassword(email, pw);
    const fbUser = cred.user;
    await fbUser.updateProfile({ displayName: username }).catch(() => {});
    const record = await ensureUserRecord(fbUser, username);
    state.sessionUser = {
      uid: fbUser.uid,
      email,
      username: record?.username || username,
      role: record?.role || "user"
    };
    state.sessionLoginAt = Date.now();
    saveState();
    e.target.reset();
    setButtonLoading(btn, false);
    closeAllModals(false);
    renderAll();
    showToast("Account created! Welcome!", "success");
  } catch (err) {
    setButtonLoading(btn, false);
    showAuthMsg(friendlyAuthError(err));
  }
};

document.getElementById("form-forgot").onsubmit = async (e) => {
  e.preventDefault();
  if (!ensureFirebaseInit() || !firebaseAuthInstance) return showAuthMsg("Firebase not initialized.");
  const btn = document.getElementById("btn-forgot-submit");
  setButtonLoading(btn, true, "Sending...");
  const email = document.getElementById("forgot-email").value.trim();
  try {
    await firebaseAuthInstance.sendPasswordResetEmail(email);
    setButtonLoading(btn, false);
    showAuthMsg(`Password reset email sent to ${email}.`);
    e.target.reset();
  } catch (err) {
    setButtonLoading(btn, false);
    showAuthMsg(friendlyAuthError(err));
  }
};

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
  const form = modal.querySelector("#form-login") || modal;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "google-signin-btn";
  btn.className = "btn-ghost";
  btn.textContent = "Continue with Google";
  btn.style.width = "100%";
  btn.style.marginTop = "10px";
  btn.onclick = async () => {
    try { await signInWithGoogleLyricNote(); }
    catch (err) { showAuthMsg(friendlyAuthError(err)); }
  };
  form.appendChild(btn);
}

document.getElementById("btn-open-appeal")?.addEventListener("click", () => {
  document.getElementById("appeal-msg").classList.add("hidden");
  document.getElementById("form-appeal").reset();
  closeAllModals(false);
  openModal("modal-appeal");
});

document.getElementById("form-appeal").onsubmit = async (e) => {
  e.preventDefault();
  const btn = document.getElementById("btn-appeal-submit");
  setButtonLoading(btn, true, "Submitting...");
  const email = document.getElementById("appeal-email").value.trim().toLowerCase();
  const reason = document.getElementById("appeal-reason").value.trim();
  const msgEl = document.getElementById("appeal-msg");
  const showMsg = (t) => { msgEl.textContent = t; msgEl.classList.remove("hidden"); };

  const cooldownUntil = state.appealCooldowns[email] || 0;
  if (Date.now() < cooldownUntil) {
    const hrs = Math.ceil((cooldownUntil - Date.now()) / 3600000);
    setButtonLoading(btn, false);
    return showMsg(`Please wait ${hrs}h before appealing again.`);
  }
  const userAppeals = state.appeals.filter(a => a.email === email);
  if (userAppeals.length >= AUTH_RULES.MAX_APPEALS_PER_USER) {
    setButtonLoading(btn, false);
    return showMsg("Maximum appeal limit (2) reached for this email.");
  }
  if (userAppeals.some(a => a.status === "Pending")) {
    setButtonLoading(btn, false);
    return showMsg("You already have a pending appeal.");
  }

  state.appeals.unshift({
    id: "ap_" + Date.now(),
    email,
    reason,
    status: "Pending",
    createdAt: Date.now()
  });
  addLog(`Appeal submitted by ${email}`);
  saveState();
  await syncAppealsToCloud();
  renderAll();
  setButtonLoading(btn, false);
  showMsg("Appeal submitted! Admin will review it soon.");
  e.target.reset();
};

document.getElementById("form-force-pw").onsubmit = async (e) => {
  e.preventDefault();
  const btn = document.getElementById("btn-force-pw-submit");
  setButtonLoading(btn, true, "Saving...");
  const uname = document.getElementById("force-username-input").value.trim();
  const p1 = document.getElementById("new-pw-input").value;
  const p2 = document.getElementById("confirm-pw-input").value;
  const msg = document.getElementById("force-pw-msg");
  const showMsg = (t) => { msg.textContent = t; msg.classList.remove("hidden"); };

  if (!/^[a-zA-Z0-9._-]{2,24}$/.test(uname)) { setButtonLoading(btn, false); return showMsg("Username: 2-24 letters, numbers, dots, underscores, or hyphens only."); }
  if (p1 !== p2) { setButtonLoading(btn, false); return showMsg("Passwords do not match."); }
  if (p1.length < 6) { setButtonLoading(btn, false); return showMsg("Password must be at least 6 characters."); }

  const fbUser = firebaseAuthInstance?.currentUser;
  if (!fbUser) { setButtonLoading(btn, false); return showMsg("No active session."); }

  try {
    const hasPassword = fbUser.providerData?.some(p => p.providerId === "password");
    if (!hasPassword && fbUser.email) {
      const cred = firebase.auth.EmailAuthProvider.credential(fbUser.email, p1);
      await fbUser.linkWithCredential(cred);
    } else if (hasPassword) {
      await fbUser.updatePassword(p1);
    }
    await fbUser.updateProfile({ displayName: uname }).catch(() => {});
    const record = await ensureUserRecord(fbUser, uname);
    if (record) {
      record.mustChangePassword = false;
      delete record.tempCreatedAt;
      await firebaseDbInstance.ref(`users/${fbUser.uid}`).update({ mustChangePassword: false }).catch(() => {});
    }
    state.sessionUser = { uid: fbUser.uid, email: fbUser.email, username: record?.username || uname, role: record?.role || "user" };
    state.sessionLoginAt = Date.now();
    saveState();
    e.target.reset();
    setButtonLoading(btn, false);
    closeAllModals(false);
    renderAll();
    showToast("Account ready!", "success");
  } catch (err) {
    setButtonLoading(btn, false);
    showMsg(friendlyAuthError(err));
  }
};

function initFirebaseAuthBridge() {
  if (!ensureFirebaseInit() || !firebaseAuthInstance) return;
  firebaseAuthInstance.onAuthStateChanged(async (fbUser) => {
    if (!fbUser) {
      if (isSigningOutManually || state.sessionUser?.uid) {
        state.sessionUser = null;
        state.sessionLoginAt = 0;
        saveState();
        renderAll();
      }
      return;
    }
    if (state.bannedUids.includes(fbUser.uid)) {
      await firebaseAuthInstance.signOut();
      return;
    }
    const email = fbUser.email || "";
    const username = fbUser.displayName || (email ? email.split("@")[0] : "user");
    let record = await ensureUserRecord(fbUser, fbUser.displayName || undefined);
    if (record?.banned) {
      await firebaseAuthInstance.signOut();
      document.getElementById("auth-appeal-box").classList.remove("hidden");
      return;
    }
    const hasPassword = fbUser.providerData?.some(p => p.providerId === "password");
    if (!hasPassword) {
      pendingGoogleUser = fbUser;
      state.sessionUser = { uid: fbUser.uid, email, username: record?.username || username, role: record?.role || "user" };
      state.sessionLoginAt = Date.now();
      saveState();
      renderAll();
      document.getElementById("force-username-input").value = record?.username || "";
      document.getElementById("force-pw-msg").classList.add("hidden");
      openModal("modal-force-pw");
      return;
    }
    state.sessionUser = { uid: fbUser.uid, email, username: record?.username || username, role: record?.role || "user" };
    state.sessionLoginAt = Date.now();
    if (record?.role === "main-admin") addLog("Main admin signed in");
    await loadUserPrefsFromCloud(fbUser.uid);
    saveState();
    renderAll();
  });
}

function initNetworkStatus() {
  const banner = document.getElementById("network-banner");
  const text = document.getElementById("network-text");
  const update = () => {
    if (navigator.onLine) {
      banner?.classList.add("hidden");
    } else {
      if (text) text.textContent = "You are offline. Changes will sync when back online.";
      banner?.classList.remove("hidden");
    }
  };
  window.addEventListener("online", () => { update(); flushOfflineQueue(); showToast("Back online!", "success"); });
  window.addEventListener("offline", () => { update(); showToast("You are offline.", "warn"); });
  update();
}

function initSystemThemeListener() {
  try {
    const mq = window.matchMedia("(prefers-color-scheme: light)");
    mq.addEventListener?.("change", (e) => {
      if (!state.themeManual) {
        state.theme = e.matches ? "light" : "dark";
        applyAppearance();
        saveState();
      }
    });
  } catch {}
}

function initKeyboardShortcuts() {
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    const typing = tag === "input" || tag === "textarea" || e.target.isContentEditable;

    if (e.altKey && e.key === "ArrowLeft" && !typing) {
      e.preventDefault();
      const anyOpen = document.querySelector(".modal:not(.hidden)");
      if (anyOpen) {
        closeAllModals(false);
        armExitGuard();
      } else if (!exitArmed) {
        exitArmed = true;
        armExitGuard();
        showToast("Press back again to exit", "info", 2000);
        clearTimeout(exitTimer);
        exitTimer = setTimeout(() => { exitArmed = false; }, 2000);
      } else {
        exitArmed = false;
        clearTimeout(exitTimer);
        history.back();
      }
      return;
    }

    if (e.key === "Escape") {
      const anyOpen = document.querySelector(".modal:not(.hidden)");
      if (anyOpen) closeAllModals(false);
      return;
    }
    if (typing) return;

    if (e.key === "/") {
      e.preventDefault();
      document.getElementById("search-input")?.focus();
    } else if (e.key.toLowerCase() === "p" && currentSongId && !document.getElementById("modal-song-view")?.classList.contains("hidden")) {
      document.getElementById("btn-pin-song")?.click();
    }
  });
}

function initCloudLiveSync() {
  if (!ensureFirebaseInit() || !firebaseDbInstance) return;

  firebaseDbInstance.ref("songs").on("value", (snap) => {
    const val = snap.val();
    if (!val) { cloudLoaded.songs = true; return; }
    const cloudSongs = dedupeSongsById(asArray(val)).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    if (!cloudSongs.length) { cloudLoaded.songs = true; return; }
    if (currentSongId && cloudLoaded.songs) {
      const localActive = state.songs.find(s => s.id === currentSongId);
      const cloudActive = cloudSongs.find(s => s.id === currentSongId);
      if (localActive && cloudActive && JSON.stringify(localActive) !== JSON.stringify(cloudActive)) {
        showToast(`"${cloudActive.title}" updated from another device.`, "info");
      }
    }
    state.songs = cloudSongs;
    cloudLoaded.songs = true;
    saveState();
    renderRecentStrip();
    renderSongList();
    if (currentSongId) {
      const active = state.songs.find(s => s.id === currentSongId);
      if (active && !document.getElementById("modal-song-view")?.classList.contains("hidden")) {
        renderSongLyrics(active);
      }
    }
  });

  firebaseDbInstance.ref("users").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.users = asArray(val);
    saveState();
    renderAll();
    if (!document.getElementById("modal-admin")?.classList.contains("hidden")) renderAdminConsole();
  });

  firebaseDbInstance.ref("deletedUsers").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.deletedUsers = asArray(val);
    saveState();
  });

  firebaseDbInstance.ref("bannedUids").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.bannedUids = Array.isArray(val) ? val : Object.values(val);
    saveState();
  });

  firebaseDbInstance.ref("appeals").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.appeals = asArray(val);
    saveState();
    renderAll();
    if (!document.getElementById("modal-admin")?.classList.contains("hidden")) renderAdminConsole();
  });

  firebaseDbInstance.ref("appealCooldowns").on("value", (snap) => {
    const val = snap.val();
    if (val && typeof val === "object") { state.appealCooldowns = val; saveState(); }
  });

  firebaseDbInstance.ref("suggestions").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.suggestions = asArray(val);
    saveState();
    renderAll();
  });

  firebaseDbInstance.ref("reports").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.reports = asArray(val);
    saveState();
    renderAll();
    if (!document.getElementById("modal-admin")?.classList.contains("hidden")) renderAdminConsole();
  });

  firebaseDbInstance.ref("logs").on("value", (snap) => {
    const val = snap.val();
    if (!val) return;
    state.logs = asArray(val).slice(0, 80);
    saveState();
    if (!document.getElementById("modal-admin")?.classList.contains("hidden")) renderAdminConsole();
  });

  firebaseDbInstance.ref("announcement").on("value", (snap) => {
    const text = snap.val();
    if (typeof text === "string") {
      state.announcement = text;
      saveState();
      renderAll();
    }
  });

  firebaseDbInstance.ref("featuredSongId").on("value", (snap) => {
    const id = snap.val();
    if (typeof id === "string") {
      state.featuredSongId = id;
      saveState();
      renderAll();
    }
  });
}

document.getElementById("btn-admin-panel").onclick = () => {
  renderAdminConsole();
  openModal("modal-admin");
};

document.querySelectorAll("[data-admin-tab]").forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll("[data-admin-tab]").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    ["overview", "appeals", "suggestions", "admins", "log", "notice"].forEach(t => {
      const el = document.getElementById("admin-tab-" + t);
      if (el) el.classList.toggle("hidden", t !== btn.dataset.adminTab);
    });
  };
});

document.getElementById("admin-user-search")?.addEventListener("input", (e) => {
  adminUserSearchQuery = e.target.value.trim().toLowerCase();
  renderAdminConsole();
});

document.getElementById("form-announcement").onsubmit = async (e) => {
  e.preventDefault();
  state.announcement = document.getElementById("input-announcement").value.trim();
  addLog("Updated pinned announcement");
  saveState();
  await syncPathToCloud("announcement", state.announcement);
  renderAll();
  closeAllModals(false);
  showToast("Announcement saved!", "success");
};
document.getElementById("btn-clear-announcement").onclick = async () => {
  state.announcement = "";
  saveState();
  await syncPathToCloud("announcement", "");
  renderAll();
  showToast("Announcement cleared.", "info");
};

document.getElementById("form-featured-song")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  state.featuredSongId = document.getElementById("select-featured-song").value;
  saveState();
  await syncPathToCloud("featuredSongId", state.featuredSongId);
  renderAll();
  closeAllModals(false);
  showToast("Featured song updated!", "success");
});

function renderAdminConsole() {
  const me = getCurrentUser();
  const appealsEl = document.getElementById("admin-tab-appeals");
  const sugEl = document.getElementById("admin-tab-suggestions");
  const adminsListEl = document.getElementById("admins-list");
  const logEl = document.getElementById("admin-tab-log");

  const statsGrid = document.getElementById("admin-stats-grid");
  if (statsGrid) {
    const totalViews = state.songs.reduce((a, s) => a + (s.views || 0), 0);
    statsGrid.innerHTML = `
      <div class="stat-card"><strong>${state.songs.length}</strong><span>Songs</span></div>
      <div class="stat-card"><strong>${state.users.length}</strong><span>Users</span></div>
      <div class="stat-card"><strong>${state.appeals.filter(a => a.status === "Pending").length}</strong><span>Pending Appeals</span></div>
      <div class="stat-card"><strong>${totalViews}</strong><span>Total Views</span></div>`;
  }

  const dupBox = document.getElementById("duplicate-songs-box");
  if (dupBox) {
    const map = new Map();
    state.songs.forEach(s => {
      const key = `${(s.title || "").toLowerCase().trim()}|${(s.artist || "").toLowerCase().trim()}`;
      map.set(key, (map.get(key) || 0) + 1);
    });
    const dups = [...map.entries()].filter(([, c]) => c > 1);
    dupBox.innerHTML = dups.length
      ? `<div class="admin-card"><strong>⚠ Duplicate Songs Detected (${dups.length})</strong><ul style="margin-top:6px; padding-left:18px;">${dups.map(([k]) => `<li>${escapeHtml(k)}</li>`).join("")}</ul></div>`
      : `<p class="muted small">No duplicate songs detected.</p>`;
  }

  const reportsBox = document.getElementById("reports-box");
  if (reportsBox) {
    reportsBox.innerHTML = state.reports.length
      ? `<h4 style="margin-bottom:8px;">Reports (${state.reports.length})</h4>` + state.reports.map(r => `
          <div class="admin-card">
            <div class="admin-card-row">
              <span><strong>${escapeHtml(r.type)}</strong> • ${escapeHtml(r.reporter)} • <span class="muted">${escapeHtml(r.status)}</span></span>
              <button class="btn-danger" data-rep-del="${r.id}">Dismiss</button>
            </div>
            <p style="margin-top:6px;">${escapeHtml(r.reason)}</p>
          </div>`).join("")
      : `<p class="muted small">No reports.</p>`;
    reportsBox.querySelectorAll("[data-rep-del]").forEach(b => b.onclick = async () => {
      state.reports = state.reports.filter(x => x.id !== b.dataset.repDel);
      saveState();
      await syncReportsToCloud();
      renderAll();
      renderAdminConsole();
    });
  }

  const featSel = document.getElementById("select-featured-song");
  if (featSel) {
    featSel.innerHTML = `<option value="">None</option>` + state.songs.map(s =>
      `<option value="${escapeHtml(s.id)}" ${s.id === state.featuredSongId ? "selected" : ""}>${escapeHtml(s.title)} — ${escapeHtml(s.artist)}</option>`
    ).join("");
  }

  if (appealsEl) {
    appealsEl.innerHTML = state.appeals.length
      ? state.appeals.map(a => `
          <div class="admin-card">
            <div class="admin-card-row">
              <span><strong>${escapeHtml(a.email)}</strong> • <span class="muted">${escapeHtml(a.status)}</span></span>
              <span class="muted small">${new Date(a.createdAt).toLocaleString()}</span>
            </div>
            <p style="margin-top:8px;">${escapeHtml(a.reason)}</p>
            ${a.status === "Pending" ? `
              <div class="form-actions" style="margin-top:8px;">
                <button class="btn-primary" data-appeal-approve="${a.id}">Approve (Restore)</button>
                <button class="btn-danger" data-appeal-reject="${a.id}">Reject</button>
              </div>` : ""}
          </div>
        `).join("")
      : `<p class="muted">No appeals yet.</p>`;

    appealsEl.querySelectorAll("[data-appeal-approve]").forEach(btn => btn.onclick = async () => {
      const ap = state.appeals.find(x => x.id === btn.dataset.appealApprove);
      if (!ap) return;
      const restored = state.deletedUsers.find(u => (u.email || "").toLowerCase() === ap.email.toLowerCase());
      if (restored) {
        restored.banned = false;
        state.users.push(restored);
        state.deletedUsers = state.deletedUsers.filter(u => u.uid !== restored.uid);
        state.bannedUids = state.bannedUids.filter(uid => uid !== restored.uid);
        addLog(`Restored account for ${ap.email} via appeal`);
      } else {
        const u = state.users.find(x => (x.email || "").toLowerCase() === ap.email.toLowerCase());
        if (u) {
          u.banned = false;
          state.bannedUids = state.bannedUids.filter(uid => uid !== u.uid);
          addLog(`Unbanned ${ap.email} via appeal`);
        }
      }
      ap.status = "Approved";
      saveState();
      await Promise.all([syncUsersToCloud(), syncDeletedUsersToCloud(), syncBannedUidsToCloud(), syncAppealsToCloud()]);
      renderAll();
      renderAdminConsole();
      showToast("Appeal approved.", "success");
    });

    appealsEl.querySelectorAll("[data-appeal-reject]").forEach(btn => btn.onclick = async () => {
      const ap = state.appeals.find(x => x.id === btn.dataset.appealReject);
      if (!ap) return;
      ap.status = "Rejected";
      state.appealCooldowns[ap.email.toLowerCase()] = Date.now() + AUTH_RULES.APPEAL_COOLDOWN_MS;
      addLog(`Rejected appeal for ${ap.email}`);
      saveState();
      await Promise.all([syncAppealsToCloud(), syncAppealCooldownsToCloud()]);
      renderAll();
      renderAdminConsole();
      showToast("Appeal rejected.", "info");
    });
  }

  if (sugEl) {
    sugEl.innerHTML = state.suggestions.length
      ? state.suggestions.map(s => {
          const votes = Array.isArray(s.votes) ? s.votes.length : 0;
          return `
          <div class="admin-card">
            <div class="admin-card-row">
              <span><strong>${escapeHtml(s.username)}</strong> • ${escapeHtml(s.type)} ${votes ? `• ▲ ${votes}` : ""} • <span class="muted">${escapeHtml(s.status)}</span></span>
              <div class="form-actions">
                ${s.status === "Pending" ? `<button class="btn-primary" data-sug-done="${s.id}">Mark Done</button>` : ""}
                <button class="btn-danger" data-sug-del="${s.id}">Delete</button>
              </div>
            </div>
            <p style="margin-top:8px;">${escapeHtml(s.message)}</p>
          </div>`;
        }).join("")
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

  const isMainAdmin = me?.role === "main-admin";
  if (adminsListEl) {
    const filteredUsers = state.users.filter(u => {
      if (!adminUserSearchQuery) return true;
      return (u.username || "").toLowerCase().includes(adminUserSearchQuery) ||
             (u.email || "").toLowerCase().includes(adminUserSearchQuery);
    });
    adminsListEl.innerHTML = filteredUsers.length
      ? filteredUsers.map(u => {
          const roleClass = u.role === "main-admin" ? "role-main" : (u.role === "admin" ? "role-co" : "role-user");
          return `
          <div class="admin-user-card">
            <div class="admin-user-left">
              <span class="avatar avatar-sm" style="background:${avatarColor(u.username || u.email || 'u')}">${initialsOf(u.username || u.email || 'U')}</span>
              <div>
                <div class="admin-user-name">${escapeHtml(u.username || u.email || "user")} ${u.banned ? `<span class="badge">BANNED</span>` : ""}</div>
                <div class="muted small">${escapeHtml(u.email || "")}</div>
              </div>
              <span class="role-pill ${roleClass}">${escapeHtml(u.role || "user")}</span>
            </div>
            ${isMainAdmin && u.role !== "main-admin" ? `
              <div class="form-actions">
                <button class="btn-ghost" data-toggle-admin="${escapeHtml(u.uid)}">
                  ${u.role === "admin" ? "Demote" : "Make Co-Admin"}
                </button>
                <button class="btn-ghost" data-reset-user="${escapeHtml(u.uid)}">Reset PW</button>
                <button class="btn-ghost" data-ban-user="${escapeHtml(u.uid)}">${u.banned ? "Unban" : "Ban"}</button>
                <button class="btn-danger" data-del-user="${escapeHtml(u.uid)}">Delete</button>
              </div>` : ""}
            ${isMainAdmin && u.role === "admin" ? `
              <div class="perm-toggles">
                <label><input type="checkbox" data-perm="manageSongs" data-uid="${escapeHtml(u.uid)}" ${u.permissions?.manageSongs ? "checked" : ""}/> Songs/Notes</label>
                <label><input type="checkbox" data-perm="manageApprovals" data-uid="${escapeHtml(u.uid)}" ${u.permissions?.manageApprovals ? "checked" : ""}/> User Approvals</label>
              </div>` : ""}
          </div>`;
        }).join("")
      : `<p class="muted">No matching users.</p>`;

    adminsListEl.querySelectorAll("[data-toggle-admin]").forEach(btn => btn.onclick = async () => {
      const u = state.users.find(x => x.uid === btn.dataset.toggleAdmin);
      if (!u) return;
      if (u.role === "admin") {
        if (!confirm(`Demote "${u.username}" to normal user?`)) return;
        u.role = "user";
        u.permissions = defaultPermissions("user");
        addLog(`Demoted "${u.username}" to user`);
      } else {
        if (!confirm(`Promote "${u.username}" to Co-Admin?`)) return;
        if (!canAddCoAdmin(state.users)) { showToast(`Admin cap reached! Max ${AUTH_RULES.MAX_ADMINS} admins allowed.`, "warn"); return; }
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
      const u = state.users.find(x => x.uid === btn.dataset.resetUser);
      if (!u || !u.email) return;
      try {
        await firebaseAuthInstance.sendPasswordResetEmail(u.email);
        showToast(`Password reset email sent to ${u.email}.`, "success");
        addLog(`Sent password reset email to "${u.username}"`);
      } catch (err) {
        showToast("Could not send reset email: " + (err.message || err), "error");
      }
    });

    adminsListEl.querySelectorAll("[data-ban-user]").forEach(btn => btn.onclick = async () => {
      const u = state.users.find(x => x.uid === btn.dataset.banUser);
      if (!u) return;
      u.banned = !u.banned;
      if (u.banned) { if (!state.bannedUids.includes(u.uid)) state.bannedUids.push(u.uid); }
      else state.bannedUids = state.bannedUids.filter(uid => uid !== u.uid);
      addLog(`${u.banned ? "Banned" : "Unbanned"} "${u.username}"`);
      saveState();
      await Promise.all([syncUsersToCloud(), syncBannedUidsToCloud()]);
      renderAll();
      renderAdminConsole();
      showToast(u.banned ? "User banned." : "User unbanned.", "info");
    });

    adminsListEl.querySelectorAll("[data-del-user]").forEach(btn => btn.onclick = async () => {
      const uid = btn.dataset.delUser;
      const u = state.users.find(x => x.uid === uid);
      if (!u || !confirm(`Delete user "${u.username}"?`)) return;
      state.deletedUsers.push({ ...u, deletedAt: Date.now() });
      state.users = state.users.filter(x => x.uid !== uid);
      if (!state.bannedUids.includes(uid)) state.bannedUids.push(uid);
      addLog(`Deleted user "${u.username}" (backup saved)`);
      saveState();
      await Promise.all([syncUsersToCloud(), syncDeletedUsersToCloud(), syncBannedUidsToCloud()]);
      renderAll();
      renderAdminConsole();
      showToast("User deleted (backup saved).", "info");
    });

    adminsListEl.querySelectorAll("[data-perm]").forEach(cb => cb.onchange = async () => {
      const u = state.users.find(x => x.uid === cb.dataset.uid);
      if (!u) return;
      u.permissions = u.permissions || defaultPermissions("admin");
      u.permissions[cb.dataset.perm] = cb.checked;
      addLog(`Updated ${cb.dataset.perm} for "${u.username}" -> ${cb.checked}`);
      saveState();
      await syncUsersToCloud();
    });
  }

  if (logEl) {
    logEl.innerHTML = state.logs.length
      ? state.logs.map(l => `<div class="admin-card"><strong>${escapeHtml(l.who)}</strong> — ${escapeHtml(l.action)} <span class="muted small">(${escapeHtml(l.time)})</span></div>`).join("")
      : `<p class="muted">No activity logged yet.</p>`;
  }
}

document.getElementById("btn-tour-done")?.addEventListener("click", () => closeAllModals(false));

window.addEventListener("error", (e) => {
  console.error("Global error:", e.error || e.message);
});
window.addEventListener("unhandledrejection", (e) => {
  console.warn("Unhandled promise rejection:", e.reason);
});

initState();
