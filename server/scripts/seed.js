require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");
const Product = require("../models/Product");

const products = [
  {
    name: "Oversized Cotton Shirt",
    slug: "oversized-cotton-shirt",
    category: "Fashion",
    brand: "Shoplex",
    basePrice: 4999,
    discountPct: 20,
    description: "Relaxed-fit shirt in breathable cotton, perfect for layering.",
    images: ["https://images.unsplash.com/photo-XXXX"],
    tags: ["shirt", "casual", "cotton"],
    variants: [
      { color: "Black", colorHex: "#1a1a1a", size: "S", sku: "OCS-BLK-S", stock: 12 },
      { color: "Black", colorHex: "#1a1a1a", size: "M", sku: "OCS-BLK-M", stock: 8 },
      { color: "White", colorHex: "#ffffff", size: "M", sku: "OCS-WHT-M", stock: 5 }
    ]
  },
  // ...repeat for all 20-30 products from your spreadsheet
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected. Wiping existing products...");
  await Product.deleteMany({});
  const created = await Product.insertMany(products);
  console.log(`✅ Seeded ${created.length} products`);
  await mongoose.disconnect();
})();