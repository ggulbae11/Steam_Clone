import express from "express";
import OpenAI from "openai";
import { games } from "../../src/data/games.js";

const router = express.Router();

const catalog = games.map((g) => ({
  id: g.id,
  title: g.title,
  category: g.category,
  tags: g.tags,
  description: g.shortDescription,
  price: g.price === 0 ? "Free" : `$${g.price}`,
  discount: g.discount || 0,
  review: g.reviewSummary,
}));

router.post("/recommend", async (req, res) => {
  const { question } = req.body;
  if (!question?.trim()) return res.status(400).json({ error: "question required" });

  const key = process.env.OPENAI_API_KEY;
  if (!key || key.length < 10) {
    return res.status(503).json({ error: "OPENAI_API_KEY not configured in .env" });
  }

  const systemPrompt = `You are a game recommendation assistant for a Steam-like store.
You will receive a user's request and a game catalog in JSON format.
Select 3 to 6 games that best match the user's request.
Consider category, tags, description, price, discount, and review scores.
Respond ONLY with valid JSON in this exact format:
{
  "ids": [array of matching game id numbers],
  "reason": "One or two sentences in the same language as the user's question explaining why these games match"
}`;

  const userPrompt = `User request: "${question}"

Game catalog:
${JSON.stringify(catalog)}`;

  try {
    const client = new OpenAI({ apiKey: key });
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: { type: "json_object" },
    });

    const parsed = JSON.parse(completion.choices[0].message.content);
    const ids = Array.isArray(parsed.ids) ? parsed.ids : [];
    const recommended = ids.map((id) => games.find((g) => g.id === id)).filter(Boolean);

    res.json({ games: recommended, reason: parsed.reason ?? "" });
  } catch (err) {
    console.error("AI recommend error:", err.message);
    res.status(500).json({ error: "AI request failed", detail: err.message });
  }
});

export default router;
