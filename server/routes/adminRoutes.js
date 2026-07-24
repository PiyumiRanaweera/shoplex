const express = require("express");
const router = express.Router();
const { protect, requireAdmin } = require("../middleware/auth");
const {
  getStats, getAllOrders, advanceOrderStatus,
  getInventory, updateVariantStock, updateProductPricing, toggleProductActive
} = require("../controllers/adminController");

router.get("/inventory", protect, requireAdmin, getInventory);
router.patch("/products/:productId/variant/:variantId", protect, requireAdmin, updateVariantStock);
router.patch("/products/:id/pricing", protect, requireAdmin, updateProductPricing);
router.patch("/products/:id/toggle", protect, requireAdmin, toggleProductActive);

router.get("/stats", protect, requireAdmin, getStats);
router.get("/orders", protect, requireAdmin, getAllOrders);
router.patch("/orders/:id/advance", protect, requireAdmin, advanceOrderStatus);

module.exports = router;