require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const mongoose = require("mongoose");
const Product = require("../models/Product");

const img = (seed) => `https://picsum.photos/seed/${seed}/600/600`;

const products = [
  // ---------------- FASHION ----------------
  {
    name: "Oversized Cotton Shirt", slug: "oversized-cotton-shirt", category: "Fashion", brand: "Shoplex",
    basePrice: 4999, discountPct: 20, description: "Relaxed-fit shirt in breathable cotton, perfect for layering.",
    images: [img("ocs-shirt")], tags: ["shirt", "casual", "cotton", "top"],
    variants: [
      { color: "Black", colorHex: "#1a1a1a", size: "S", sku: "OCS-BLK-S", stock: 12 },
      { color: "Black", colorHex: "#1a1a1a", size: "M", sku: "OCS-BLK-M", stock: 8 },
      { color: "White", colorHex: "#ffffff", size: "M", sku: "OCS-WHT-M", stock: 5 }
    ]
  },
  {
    name: "Slim Fit Denim Jeans", slug: "slim-fit-denim-jeans", category: "Fashion", brand: "Shoplex",
    basePrice: 6499, discountPct: 15, description: "Stretch denim with a modern slim cut, built to last.",
    images: [img("denim-jeans")], tags: ["jeans", "denim", "casual", "bottom"],
    variants: [
      { color: "Indigo", colorHex: "#2b3a67", size: "M", sku: "SFD-IND-M", stock: 14 },
      { color: "Indigo", colorHex: "#2b3a67", size: "L", sku: "SFD-IND-L", stock: 10 },
      { color: "Black", colorHex: "#1a1a1a", size: "M", sku: "SFD-BLK-M", stock: 3 }
    ]
  },
  {
    name: "Wool Blend Overcoat", slug: "wool-blend-overcoat", category: "Fashion", brand: "Shoplex",
    basePrice: 12999, discountPct: 10, description: "Tailored overcoat in a warm wool blend for cold evenings.",
    images: [img("overcoat")], tags: ["coat", "winter", "formal", "outerwear"],
    variants: [
      { color: "Camel", colorHex: "#c19a6b", size: "M", sku: "WBO-CAM-M", stock: 6 },
      { color: "Charcoal", colorHex: "#36454f", size: "L", sku: "WBO-CHA-L", stock: 4 }
    ]
  },
  {
    name: "Pleated Midi Skirt", slug: "pleated-midi-skirt", category: "Fashion", brand: "Shoplex",
    basePrice: 5499, discountPct: 0, description: "Flowing pleats in a versatile midi length.",
    images: [img("midi-skirt")], tags: ["skirt", "formal", "bottom"],
    variants: [
      { color: "Blush", colorHex: "#eab8b8", size: "S", sku: "PMS-BLU-S", stock: 9 },
      { color: "Black", colorHex: "#1a1a1a", size: "M", sku: "PMS-BLK-M", stock: 7 }
    ]
  },
  {
    name: "Classic Leather Handbag", slug: "classic-leather-handbag", category: "Fashion", brand: "Shoplex",
    basePrice: 8999, discountPct: 25, description: "Structured handbag in full-grain leather with brass hardware.",
    images: [img("handbag")], tags: ["bag", "leather", "accessory", "gift"],
    variants: [
      { color: "Tan", colorHex: "#d2a679", size: "One Size", sku: "CLH-TAN-OS", stock: 4 },
      { color: "Black", colorHex: "#1a1a1a", size: "One Size", sku: "CLH-BLK-OS", stock: 11 }
    ]
  },
  {
    name: "Retro Sunglasses", slug: "retro-sunglasses", category: "Fashion", brand: "Shoplex",
    basePrice: 3499, discountPct: 30, description: "UV400 lenses in a timeless round frame.",
    images: [img("sunglasses")], tags: ["sunglasses", "accessory", "summer", "gift"],
    variants: [
      { color: "Tortoise", colorHex: "#6b4423", size: "One Size", sku: "RS-TOR-OS", stock: 20 },
      { color: "Black", colorHex: "#1a1a1a", size: "One Size", sku: "RS-BLK-OS", stock: 15 }
    ]
  },

  // ---------------- BEAUTY ----------------
  {
    name: "Vitamin C Face Serum", slug: "vitamin-c-face-serum", category: "Beauty", brand: "Shoplex",
    basePrice: 2999, discountPct: 10, description: "Brightening serum with 15% vitamin C and hyaluronic acid.",
    images: [img("serum")], tags: ["skincare", "serum", "brightening"],
    variants: [{ color: "N/A", colorHex: "#f5f0e6", size: "30ml", sku: "VCS-30", stock: 25 }]
  },
  {
    name: "Matte Liquid Lipstick", slug: "matte-liquid-lipstick", category: "Beauty", brand: "Shoplex",
    basePrice: 1899, discountPct: 0, description: "Long-wear matte finish in a rich pigmented formula.",
    images: [img("lipstick")], tags: ["makeup", "lips", "gift"],
    variants: [
      { color: "Ruby Red", colorHex: "#9b111e", size: "One Size", sku: "MLL-RUB", stock: 18 },
      { color: "Nude Rose", colorHex: "#c48a7a", size: "One Size", sku: "MLL-NUD", stock: 12 }
    ]
  },
  {
    name: "Hydrating Face Sunscreen SPF50", slug: "hydrating-sunscreen-spf50", category: "Beauty", brand: "Shoplex",
    basePrice: 2199, discountPct: 5, description: "Lightweight, non-greasy daily SPF50 protection.",
    images: [img("sunscreen")], tags: ["skincare", "sunscreen", "daily"],
    variants: [{ color: "N/A", colorHex: "#f5f0e6", size: "50ml", sku: "HFS-50", stock: 30 }]
  },
  {
    name: "Argan Oil Hair Mask", slug: "argan-oil-hair-mask", category: "Beauty", brand: "Shoplex",
    basePrice: 2499, discountPct: 15, description: "Deep-conditioning mask for dry and damaged hair.",
    images: [img("hairmask")], tags: ["haircare", "mask", "repair"],
    variants: [{ color: "N/A", colorHex: "#f5f0e6", size: "200ml", sku: "AOH-200", stock: 16 }]
  },
  {
    name: "Rose Gold Makeup Brush Set", slug: "rose-gold-brush-set", category: "Beauty", brand: "Shoplex",
    basePrice: 3999, discountPct: 20, description: "12-piece professional brush set with a travel pouch.",
    images: [img("brushset")], tags: ["makeup", "tools", "gift"],
    variants: [{ color: "Rose Gold", colorHex: "#b76e79", size: "12-piece", sku: "RGB-12", stock: 2 }]
  },

  // ---------------- ELECTRONICS ----------------
  {
    name: "Wireless Noise-Cancelling Headphones", slug: "wireless-anc-headphones", category: "Electronics", brand: "Shoplex",
    basePrice: 15999, discountPct: 12, description: "Over-ear headphones with 30-hour battery and ANC.",
    images: [img("headphones")], tags: ["audio", "headphones", "wireless", "gift"],
    variants: [
      { color: "Black", colorHex: "#1a1a1a", size: "One Size", sku: "WAH-BLK", stock: 9 },
      { color: "Silver", colorHex: "#c0c0c0", size: "One Size", sku: "WAH-SIL", stock: 6 }
    ]
  },
  {
    name: "Smartwatch Series X", slug: "smartwatch-series-x", category: "Electronics", brand: "Shoplex",
    basePrice: 24999, discountPct: 8, description: "Fitness tracking, notifications, and 7-day battery life.",
    images: [img("smartwatch")], tags: ["wearable", "fitness", "gift", "tech"],
    variants: [
      { color: "Midnight", colorHex: "#1a1a1a", size: "44mm", sku: "SWX-MID-44", stock: 7 },
      { color: "Rose Gold", colorHex: "#b76e79", size: "40mm", sku: "SWX-RG-40", stock: 3 }
    ]
  },
  {
    name: "Portable Bluetooth Speaker", slug: "portable-bluetooth-speaker", category: "Electronics", brand: "Shoplex",
    basePrice: 8999, discountPct: 20, description: "Waterproof speaker with deep bass and 12-hour playtime.",
    images: [img("speaker")], tags: ["audio", "speaker", "outdoor"],
    variants: [
      { color: "Black", colorHex: "#1a1a1a", size: "One Size", sku: "PBS-BLK", stock: 14 },
      { color: "Blue", colorHex: "#2b6cb0", size: "One Size", sku: "PBS-BLU", stock: 10 }
    ]
  },
  {
    name: "Fast Charging Power Bank 20000mAh", slug: "power-bank-20000mah", category: "Electronics", brand: "Shoplex",
    basePrice: 5499, discountPct: 0, description: "Charge two devices at once with 20000mAh of capacity.",
    images: [img("powerbank")], tags: ["charging", "travel", "tech"],
    variants: [{ color: "Black", colorHex: "#1a1a1a", size: "One Size", sku: "PB-20000", stock: 22 }]
  },
  {
    name: "Mechanical Keyboard (Hot-Swap)", slug: "mechanical-keyboard-hotswap", category: "Electronics", brand: "Shoplex",
    basePrice: 13999, discountPct: 15, description: "75% layout with hot-swappable switches and RGB backlight.",
    images: [img("keyboard")], tags: ["keyboard", "gaming", "tech", "desk"],
    variants: [{ color: "Black", colorHex: "#1a1a1a", size: "75%", sku: "MK-75-BLK", stock: 5 }]
  },

  // ---------------- HOME & LIVING ----------------
  {
    name: "Ceramic Pour-Over Coffee Set", slug: "ceramic-pour-over-set", category: "Home & Living", brand: "Shoplex",
    basePrice: 6999, discountPct: 10, description: "Hand-glazed dripper and carafe for slow morning coffee.",
    images: [img("pourover")], tags: ["kitchen", "coffee", "gift"],
    variants: [{ color: "Terracotta", colorHex: "#c56b4a", size: "600ml", sku: "CPO-600", stock: 8 }]
  },
  {
    name: "Linen Throw Pillow Cover Set", slug: "linen-throw-pillow-set", category: "Home & Living", brand: "Shoplex",
    basePrice: 3499, discountPct: 0, description: "Set of 2 breathable linen covers, 45x45cm.",
    images: [img("pillow")], tags: ["decor", "living room", "textile"],
    variants: [
      { color: "Sage", colorHex: "#9caf88", size: "45x45cm", sku: "LTP-SAGE", stock: 17 },
      { color: "Ivory", colorHex: "#f0ead6", size: "45x45cm", sku: "LTP-IVR", stock: 13 }
    ]
  },
  {
    name: "Scented Soy Candle — Cedar & Amber", slug: "soy-candle-cedar-amber", category: "Home & Living", brand: "Shoplex",
    basePrice: 2799, discountPct: 5, description: "40-hour burn time, hand-poured soy wax.",
    images: [img("candle")], tags: ["candle", "gift", "decor"],
    variants: [{ color: "N/A", colorHex: "#3e2723", size: "220g", sku: "SSC-220", stock: 24 }]
  },
  {
    name: "Rattan Table Lamp", slug: "rattan-table-lamp", category: "Home & Living", brand: "Shoplex",
    basePrice: 7499, discountPct: 18, description: "Warm ambient lighting with a handwoven rattan shade.",
    images: [img("lamp")], tags: ["lighting", "decor", "living room"],
    variants: [{ color: "Natural", colorHex: "#c8a165", size: "One Size", sku: "RTL-NAT", stock: 4 }]
  },
  {
    name: "Marble-Effect Ceramic Vase", slug: "marble-ceramic-vase", category: "Home & Living", brand: "Shoplex",
    basePrice: 4299, discountPct: 0, description: "Statement vase with a hand-painted marble finish.",
    images: [img("vase")], tags: ["decor", "gift", "living room"],
    variants: [{ color: "White/Grey", colorHex: "#e8e6e1", size: "30cm", sku: "MCV-30", stock: 6 }]
  },

  // ---------------- SPORTS ----------------
  {
    name: "Performance Running Shoes", slug: "performance-running-shoes", category: "Sports", brand: "Shoplex",
    basePrice: 11999, discountPct: 15, description: "Lightweight cushioning built for daily mileage.",
    images: [img("running-shoes")], tags: ["shoes", "running", "footwear"],
    variants: [
      { color: "Black/Volt", colorHex: "#1a1a1a", size: "9", sku: "PRS-BV-9", stock: 10 },
      { color: "Grey", colorHex: "#808080", size: "10", sku: "PRS-GRY-10", stock: 6 }
    ]
  },
  {
    name: "Yoga Mat — Non-Slip", slug: "yoga-mat-nonslip", category: "Sports", brand: "Shoplex",
    basePrice: 3999, discountPct: 10, description: "6mm extra-thick mat with a non-slip textured surface.",
    images: [img("yogamat")], tags: ["yoga", "fitness", "home workout"],
    variants: [
      { color: "Lavender", colorHex: "#c3b1e1", size: "183x61cm", sku: "YM-LAV", stock: 19 },
      { color: "Charcoal", colorHex: "#36454f", size: "183x61cm", sku: "YM-CHA", stock: 14 }
    ]
  },
  {
    name: "Adjustable Dumbbell Set", slug: "adjustable-dumbbell-set", category: "Sports", brand: "Shoplex",
    basePrice: 18999, discountPct: 5, description: "Space-saving pair, adjustable from 2.5kg to 24kg each.",
    images: [img("dumbbells")], tags: ["fitness", "strength", "home gym"],
    variants: [{ color: "Black", colorHex: "#1a1a1a", size: "2.5-24kg", sku: "ADS-24", stock: 3 }]
  },
  {
    name: "Insulated Sports Water Bottle", slug: "insulated-sports-bottle", category: "Sports", brand: "Shoplex",
    basePrice: 2299, discountPct: 0, description: "Keeps drinks cold 24h / hot 12h. 750ml capacity.",
    images: [img("bottle")], tags: ["hydration", "outdoor", "gym"],
    variants: [
      { color: "Steel", colorHex: "#71797e", size: "750ml", sku: "ISB-STL", stock: 28 },
      { color: "Coral", colorHex: "#ff7f50", size: "750ml", sku: "ISB-COR", stock: 20 }
    ]
  }
];

(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected. Wiping existing products...");
  await Product.deleteMany({});
  const created = await Product.insertMany(products);
  console.log(`✅ Seeded ${created.length} products`);
  await mongoose.disconnect();
})();
