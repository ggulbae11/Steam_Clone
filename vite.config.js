import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  server: {
    proxy: {
      "/api": "http://localhost:3001",
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        cart: resolve(__dirname, "cart.html"),
        game: resolve(__dirname, "game.html"),
        search: resolve(__dirname, "search.html"),
        discovery: resolve(__dirname, "discovery.html"),
        wishlist: resolve(__dirname, "wishlist.html"),
      },
    },
  },
});
