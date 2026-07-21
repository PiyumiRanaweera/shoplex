const express = require("express");
const router = express.Router();
const { getProducts, getProductBySlug, getRelatedProducts } = require("../controllers/productController");

router.get("/", getProducts);
router.get("/:slug/related", getRelatedProducts);
router.get("/:slug", getProductBySlug);

module.exports = router;