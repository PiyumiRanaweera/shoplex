const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name:     { type: String, required: true, trim: true },
  email:    { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true, select: false }, // hidden by default in queries
  role:     { type: String, enum: ["customer", "admin"], default: "customer" },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }],
  recentlyViewed: [{ type: mongoose.Schema.Types.ObjectId, ref: "Product" }]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);