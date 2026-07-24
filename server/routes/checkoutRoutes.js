const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { createCheckoutSession, getOrderById, getMyOrders } = require("../controllers/checkoutController");

router.post("/", protect, createCheckoutSession);
router.get("/order/:id", protect, getOrderById);
router.get("/orders/mine", protect, getMyOrders);
module.exports = router;