import mongoose from "mongoose";

const reviewSchema = new mongoose.Schema(
  {
    gameId: { type: Number, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    author: { type: String, required: true },
    rating: { type: String, enum: ["recommended", "not_recommended"], required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

reviewSchema.index({ gameId: 1, userId: 1 }, { unique: true });

export default mongoose.model("Review", reviewSchema);
