import mongoose from "mongoose";

const clickSchema = new mongoose.Schema({
  timestamp: Date,
  referrer: String,
  geo: String,
});

const urlSchema = new mongoose.Schema({
  url: { type: String, required: true },
  shortcode: { type: String, unique: true, required: true },
  createdAt: { type: Date, default: Date.now },
  expiryAt: { type: Date, required: true },
  clicks: { type: Number, default: 0 },
  clickDetails: [clickSchema],
});

urlSchema.index({ expiryAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model("Url", urlSchema);
