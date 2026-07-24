require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();
app.use(cors());

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

// Webhook route needs raw body — must come BEFORE express.json()
const { stripeWebhook } = require("./controllers/checkoutController");
app.post("/api/checkout/webhook", express.raw({ type: "application/json" }), stripeWebhook);

app.use(express.json());

const productRoutes = require("./routes/productRoutes");
app.use("/api/products", productRoutes);

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);

const checkoutRoutes = require("./routes/checkoutRoutes");
app.use("/api/checkout", checkoutRoutes);
// health check — proves the API is alive
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "shoplex-api" });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(process.env.PORT || 5000, () =>
      console.log(`🚀 Shoplex API on port ${process.env.PORT || 5000}`));
  })
  .catch(err => {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  });