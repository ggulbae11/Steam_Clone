import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import Review from "../models/Review.js";

const router = Router();

router.get("/:gameId", async (req, res) => {
  const reviews = await Review.find({ gameId: Number(req.params.gameId) }).sort({ createdAt: -1 });
  res.json(reviews.map((r) => ({
    author: r.author,
    rating: r.rating,
    text: r.text,
    date: r.createdAt,
  })));
});

router.post("/:gameId", requireAuth, async (req, res) => {
  try {
    const gameId = Number(req.params.gameId);
    const { rating, text } = req.body;
    const existing = await Review.findOne({ gameId, userId: req.user.id });
    if (existing) return res.status(409).json({ error: "already_reviewed" });

    await Review.create({ gameId, userId: req.user.id, author: req.user.username, rating, text });
    res.json({ ok: true });
  } catch {
    res.status(500).json({ error: "server_error" });
  }
});

router.delete("/:gameId", requireAuth, async (req, res) => {
  await Review.deleteOne({ gameId: Number(req.params.gameId), userId: req.user.id });
  res.json({ ok: true });
});

export default router;
