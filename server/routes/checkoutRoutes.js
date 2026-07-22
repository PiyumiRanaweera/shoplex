const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { createCheckoutSession, getOrderById } = require("../controllers/checkoutController");

router.post("/", protect, createCheckoutSession);
router.get("/order/:id", protect, getOrderById);
module.exports = router;