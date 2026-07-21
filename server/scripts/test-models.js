require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");
const Product = require("../models/Product");

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  const p = await Product.create({
    name: "Test Oversized Shirt",
    slug: "test-oversized-shirt",
    category: "Fashion",
    basePrice: 4999,
    discountPct: 20,
    tags: ["shirt", "casual"],
    variants: [{ color: "Black", colorHex: "#1a1a1a", size: "M", sku: "TOS-BLK-M", stock: 10 }]
  });
  console.log("Created:", p.name, "| finalPrice:", p.finalPrice);
  await Product.deleteOne({ _id: p._id });
  console.log("Cleaned up ✅");
  await mongoose.disconnect();
})();