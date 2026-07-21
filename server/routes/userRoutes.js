const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/auth");
const { getWishlist, toggleWishlist } = require("../controllers/authController"); // or userController

router.get("/wishlist", protect, getWishlist);
router.post("/wishlist/:productId", protect, toggleWishlist);

module.exports = router;