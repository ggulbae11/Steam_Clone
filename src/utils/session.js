import { apiPost, getToken, setToken, clearToken } from "./api.js";

const SESSION_KEY = "steam_clone_session";

const guestSession = {
  isLoggedIn: false,
  profileName: "",
  avatarInitial: "G",
  notifications: 0,
  region: "South Korea",
  language: "English",
  languageCode: "en",
};

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return guestSession;
  try {
    return { ...guestSession, ...JSON.parse(raw) };
  } catch {
    return guestSession;
  }
}

export function setSession(session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function setLanguage(languageCode) {
  const current = getSession();
  const next = {
    ...current,
    languageCode,
    language: languageCode === "ko" ? "Korean" : "English",
  };
  setSession(next);
  return next;
}

function applySyncData(sync) {
  const { games } = window.__steamGames__ ?? {};
  if (sync.cart && games) {
    const cartGames = sync.cart.map((id) => games.find((g) => g.id === id)).filter(Boolean);
    localStorage.setItem("steam_clone_cart", JSON.stringify(cartGames));
  }
  if (sync.wishlist) localStorage.setItem("steam_clone_wishlist", JSON.stringify(sync.wishlist));
  if (sync.followedGames) localStorage.setItem("steam_clone_followed", JSON.stringify(sync.followedGames));
  if (sync.points != null) localStorage.setItem("steam_clone_points", String(sync.points));
  if (sync.ownedItems) localStorage.setItem("steam_clone_owned_items", JSON.stringify(sync.ownedItems));
}

export async function signUp(username, password, email = "") {
  try {
    const { token, user, sync } = await apiPost("/api/auth/signup", { username, password, email });
    setToken(token);
    applySyncData(sync);
    setSession({
      isLoggedIn: true,
      profileName: user.username,
      avatarInitial: user.username[0].toUpperCase(),
      notifications: 0,
      region: user.region,
      language: user.languageCode === "ko" ? "Korean" : "English",
      languageCode: user.languageCode,
    });
    return { ok: true };
  } catch (err) {
    if (err.status === 409) return { ok: false, error: "username_taken" };
    return { ok: false, error: "generic" };
  }
}

export async function signIn(username, password) {
  try {
    const { token, user, sync } = await apiPost("/api/auth/login", { username, password });
    setToken(token);
    applySyncData(sync);
    const current = getSession();
    setSession({
      isLoggedIn: true,
      profileName: user.username,
      avatarInitial: user.username[0].toUpperCase(),
      notifications: 0,
      region: user.region,
      language: current.language,
      languageCode: current.languageCode,
    });
    return { ok: true };
  } catch {
    return { ok: false, error: "invalid_credentials" };
  }
}

export function signOut() {
  clearToken();
  const current = getSession();
  setSession({ ...guestSession, language: current.language, languageCode: current.languageCode });
}

export function toggleMockLogin() {
  const current = getSession();
  if (current.isLoggedIn) {
    signOut();
    return getSession();
  }
  const loggedIn = {
    isLoggedIn: true,
    profileName: "TarnishedKim",
    avatarInitial: "T",
    notifications: 3,
    region: "South Korea",
    language: current.language,
    languageCode: current.languageCode,
  };
  setSession(loggedIn);
  return loggedIn;
}
