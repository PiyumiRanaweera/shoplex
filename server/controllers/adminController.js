const Order = require("../models/Order");
const Product = require("../models/Product");

exports.getStats = async (req, res) => {
  try {
    const orders = await Order.find({ paymentStatus: "paid" });
    const revenue = orders.reduce((sum, o) => sum + o.total, 0);
    const orderCount = orders.length;

    const products = await Product.find({ isActive: true });
    const unitsInStock = products.reduce(
      (sum, p) => sum + p.variants.reduce((s, v) => s + v.stock, 0), 0
    );
    const lowStockCount = products.filter(p =>
      p.variants.some(v => v.stock > 0 && v.stock <= 5)
    ).length;

    res.json({ revenue, orderCount, unitsInStock, lowStockCount });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("user", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.advanceOrderStatus = async (req, res) => {
  try {
    const STATUSES = ["placed", "processing", "shipped", "delivered"];
    const order = await require("../models/Order").findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    const currentIndex = STATUSES.indexOf(order.status);
    if (currentIndex >= STATUSES.length - 1) {
      return res.status(400).json({ message: "Order already delivered" });
    }

    order.status = STATUSES[currentIndex + 1];
    order.statusHistory.push({ status: order.status });
    await order.save();

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getInventory = async (req, res) => {
  try {
    const products = await Product.find().sort({ name: 1 }); // includes inactive too, admin needs to see everything
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateVariantStock = async (req, res) => {
  try {
    const { productId, variantId } = req.params;
    const { stock } = req.body;

    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const variant = product.variants.id(variantId); // Mongoose subdocument lookup by _id
    if (!variant) return res.status(404).json({ message: "Variant not found" });

    variant.stock = Math.max(0, Number(stock)); // never allow negative stock
    await product.save();

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProductPricing = async (req, res) => {
  try {
    const { basePrice, discountPct } = req.body;
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (basePrice !== undefined) product.basePrice = Math.max(0, Number(basePrice));
    if (discountPct !== undefined) product.discountPct = Math.min(90, Math.max(0, Number(discountPct)));
    await product.save();

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleProductActive = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    product.isActive = !product.isActive;
    await product.save();

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};