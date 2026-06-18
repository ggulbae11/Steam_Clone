import { apiGet, apiPost, apiDelete, getToken } from "./api.js";

const REVIEWS_KEY = "steam_clone_reviews";

function loadAll() {
  try {
    return JSON.parse(localStorage.getItem(REVIEWS_KEY)) ?? {};
  } catch {
    return {};
  }
}

function saveAll(data) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(data));
}

export function getReviews(gameId) {
  return loadAll()[gameId] ?? [];
}

export function hasReviewed(gameId, author) {
  return getReviews(gameId).some((r) => r.author === author);
}

export async function addReview(gameId, { author, rating, text }) {
  // Update localStorage immediately
  const all = loadAll();
  const list = all[gameId] ?? [];
  list.unshift({ author, rating, text, date: new Date().toISOString() });
  all[gameId] = list;
  saveAll(all);

  // Sync to server
  if (getToken()) {
    try {
      await apiPost(`/api/reviews/${gameId}`, { rating, text });
    } catch {
      // Keep localStorage version even if server fails
    }
  }
  return list;
}

export async function deleteReview(gameId, author) {
  const all = loadAll();
  all[gameId] = (all[gameId] ?? []).filter((r) => r.author !== author);
  saveAll(all);

  if (getToken()) {
    apiDelete(`/api/reviews/${gameId}`).catch(() => {});
  }
  return all[gameId];
}

export async function syncReviews(gameId) {
  if (!getToken()) return;
  try {
    const serverReviews = await apiGet(`/api/reviews/${gameId}`);
    const all = loadAll();
    all[gameId] = serverReviews;
    saveAll(all);
  } catch {
    // Fall back to localStorage
  }
}
