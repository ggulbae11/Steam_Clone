const RECENT_VIEWS_KEY = "steam_clone_recent_views";
const RECENT_SEARCHES_KEY = "steam_clone_recent_searches";
const HIDDEN_GAMES_KEY = "steam_clone_hidden_games";

function readList(key) {
  const raw = localStorage.getItem(key);

  if (!raw) {
    return [];
  }

  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeList(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function getRecentViews() {
  return readList(RECENT_VIEWS_KEY);
}

export function addRecentView(gameId) {
  const next = [gameId, ...getRecentViews().filter((id) => id !== gameId)].slice(0, 8);
  writeList(RECENT_VIEWS_KEY, next);
}

export function getRecentSearches() {
  return readList(RECENT_SEARCHES_KEY);
}

export function addRecentSearch(query) {
  if (!query) {
    return;
  }

  const normalized = query.trim();

  if (!normalized) {
    return;
  }

  const next = [normalized, ...getRecentSearches().filter((item) => item.toLowerCase() !== normalized.toLowerCase())].slice(0, 8);
  writeList(RECENT_SEARCHES_KEY, next);
}

export function getHiddenGameIds() {
  return readList(HIDDEN_GAMES_KEY);
}

export function hideGame(gameId) {
  const current = getHiddenGameIds();

  if (current.includes(gameId)) {
    return current;
  }

  const next = [...current, gameId];
  writeList(HIDDEN_GAMES_KEY, next);
  return next;
}

export function clearHiddenGames() {
  writeList(HIDDEN_GAMES_KEY, []);
}
