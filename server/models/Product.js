const mongoose = require("mongoose");

const variantSchema = new mongoose.Schema({
  color:    { type: String, required: true },   // "Black"
  colorHex: { type: String, default: "#000000" }, // for the color dots
  size:     { type: String, required: true },   // "S" | "M" | "L" | "XL"
  sku:      { type: String, required: true },   // "OCS-BLK-M"
  stock:    { type: Number, default: 0, min: 0 }
}, { _id: true });

const productSchema = new mongoose.Schema({
  name:        { type: String, required: true, trim: true },
  slug:        { type: String, required: true, unique: true, lowercase: true },
  description: { type: String, default: "" },
  category:    { type: String, required: true, index: true },
  brand:       { type: String, default: "Shoplex" },
  basePrice:   { type: Number, required: true, min: 0 },
  discountPct: { type: Number, default: 0, min: 0, max: 90 },
  images:      [String],
  tags:        { type: [String], index: true },
  variants:    [variantSchema],
  ratingAvg:   { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  isActive:    { type: Boolean, default: true }
}, { timestamps: true });

// virtual: price after discount — handy everywhere
productSchema.virtual("finalPrice").get(function () {
  return +(this.basePrice * (1 - this.discountPct / 100)).toFixed(2);
});
productSchema.set("toJSON", { virtuals: true });

module.exports = mongoose.model("Product", productSchema);