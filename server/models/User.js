import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    email: { type: String, default: "" },
    passwordHash: { type: String, required: true },
    region: { type: String, default: "South Korea" },
    languageCode: { type: String, default: "en" },
    points: { type: Number, default: 1000 },
    ownedItems: { type: [String], default: [] },
    cart: { type: [Number], default: [] },
    wishlist: { type: [Number], default: [] },
    followedGames: { type: [Number], default: [] },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
