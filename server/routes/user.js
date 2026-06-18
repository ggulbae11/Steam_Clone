import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import User from "../models/User.js";

const router = Router();
router.use(requireAuth);

router.get("/sync", async (req, res) => {
  const user = await User.findById(req.user.id).select("-passwordHash");
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({
    cart: user.cart,
    wishlist: user.wishlist,
    followedGames: user.followedGames,
    points: user.points,
    ownedItems: user.ownedItems,
    region: user.region,
    languageCode: user.languageCode,
  });
});

// Cart
router.post("/cart/:gameId", async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, { $addToSet: { cart: Number(req.params.gameId) } });
  res.json({ ok: true });
});

router.delete("/cart/:gameId", async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, { $pull: { cart: Number(req.params.gameId) } });
  res.json({ ok: true });
});

// Wishlist
router.post("/wishlist/:gameId", async (req, res) => {
  const gameId = Number(req.params.gameId);
  const user = await User.findById(req.user.id);
  const isIn = user.wishlist.includes(gameId);
  if (isIn) {
    await User.findByIdAndUpdate(req.user.id, { $pull: { wishlist: gameId } });
  } else {
    await User.findByIdAndUpdate(req.user.id, { $addToSet: { wishlist: gameId } });
  }
  res.json({ ok: true, isWishlisted: !isIn });
});

// Follows
router.post("/follows/:gameId", async (req, res) => {
  const gameId = Number(req.params.gameId);
  const user = await User.findById(req.user.id);
  const isIn = user.followedGames.includes(gameId);
  if (isIn) {
    await User.findByIdAndUpdate(req.user.id, { $pull: { followedGames: gameId } });
  } else {
    await User.findByIdAndUpdate(req.user.id, { $addToSet: { followedGames: gameId } });
  }
  res.json({ ok: true, isFollowing: !isIn });
});

// Profile
router.patch("/profile", async (req, res) => {
  const { username, region, languageCode } = req.body;
  const update = {};
  if (username?.length >= 3) update.username = username;
  if (region) update.region = region;
  if (languageCode) update.languageCode = languageCode;
  await User.findByIdAndUpdate(req.user.id, update);
  res.json({ ok: true });
});

// Points purchase
router.post("/points/purchase", async (req, res) => {
  const { itemId, cost } = req.body;
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  if (user.points < cost) return res.status(400).json({ error: "insufficient_points" });
  if (user.ownedItems.includes(itemId)) return res.status(400).json({ error: "already_owned" });

  await User.findByIdAndUpdate(req.user.id, {
    $inc: { points: -cost },
    $push: { ownedItems: itemId },
  });
  res.json({ ok: true, newPoints: user.points - cost });
});

export default router;
