import { games } from "../data/games.js";
import { getToken, clearToken, apiGet } from "./api.js";

export async function syncFromServer() {
  if (!getToken()) return;
  try {
    const data = await apiGet("/api/user/sync");
    // Cart: IDs → full game objects (for cart page display)
    const cartGames = data.cart.map((id) => games.find((g) => g.id === id)).filter(Boolean);
    localStorage.setItem("steam_clone_cart", JSON.stringify(cartGames));
    localStorage.setItem("steam_clone_wishlist", JSON.stringify(data.wishlist));
    localStorage.setItem("steam_clone_followed", JSON.stringify(data.followedGames));
    localStorage.setItem("steam_clone_points", String(data.points));
    localStorage.setItem("steam_clone_owned_items", JSON.stringify(data.ownedItems));
  } catch (err) {
    if (err.status === 401) clearToken();
  }
}
