const Product = require("../models/Product");

// GET /api/products?category=&search=&sort=&page=
exports.getProducts = async (req, res) => {
  try {
    const { category, search, sort, page = 1, limit = 12 } = req.query;
    const filter = { isActive: true };
    if (category && category !== "All") filter.category = category;
    if (search) filter.name = { $regex: search, $options: "i" };

    const sortMap = {
      price:  { basePrice: 1 },
      newest: { createdAt: -1 },
      rating: { ratingAvg: -1 }
    };

    const products = await Product.find(filter)
      .sort(sortMap[sort] || { createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(+limit);

    const total = await Product.countDocuments(filter);

    res.json({ products, total, page: +page, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /api/products/:slug
exports.getProductBySlug = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRelatedProducts = async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug, isActive: true });
    if (!product) return res.status(404).json({ message: "Product not found" });
    const related = await Product.find({
      _id: { $ne: product._id }, isActive: true, tags: { $in: product.tags }
    }).limit(4);
    res.json(related);
  } catch (err) { res.status(500).json({ message: err.message }); }
};