import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = Router();

function makeToken(userId, username) {
  return jwt.sign({ id: userId, username }, process.env.JWT_SECRET, { expiresIn: "30d" });
}

function syncPayload(user) {
  return {
    cart: user.cart,
    wishlist: user.wishlist,
    followedGames: user.followedGames,
    points: user.points,
    ownedItems: user.ownedItems,
  };
}

router.post("/signup", async (req, res) => {
  try {
    const { username, password, email = "" } = req.body;
    if (!username || !password) return res.status(400).json({ error: "Missing fields" });

    const existing = await User.findOne({ username });
    if (existing) return res.status(409).json({ error: "username_taken" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, passwordHash });

    res.json({
      token: makeToken(user._id, user.username),
      user: { username: user.username, region: user.region, languageCode: user.languageCode },
      sync: syncPayload(user),
    });
  } catch {
    res.status(500).json({ error: "server_error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) return res.status(401).json({ error: "invalid_credentials" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: "invalid_credentials" });

    res.json({
      token: makeToken(user._id, user.username),
      user: { username: user.username, region: user.region, languageCode: user.languageCode },
      sync: syncPayload(user),
    });
  } catch {
    res.status(500).json({ error: "server_error" });
  }
});

export default router;
