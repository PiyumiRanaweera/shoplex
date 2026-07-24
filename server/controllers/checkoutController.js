const Stripe = require("stripe");
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
const Order = require("../models/Order");
const Product = require("../models/Product");
const mongoose = require("mongoose");

exports.stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    console.error("Webhook signature verification failed:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const orderId = session.metadata.orderId;

    const dbSession = await mongoose.startSession();
    try {
      await dbSession.withTransaction(async () => {
        const order = await Order.findById(orderId).session(dbSession);
        if (!order || order.paymentStatus === "paid") {
          console.log(`Order ${orderId} already processed, skipping duplicate webhook`);
          return;
        }

        for (const item of order.items) {
          const product = await Product.findById(item.product).session(dbSession);
          const variant = product.variants.find(v => v.color === item.color && v.size === item.size);
          if (!variant || variant.stock < item.qty) {
            throw new Error(`Insufficient stock for ${item.name} during fulfillment`);
          }
          variant.stock -= item.qty;
          await product.save({ session: dbSession });
        }

        order.paymentStatus = "paid";
        order.statusHistory.push({ status: "placed" });
        await order.save({ session: dbSession });
      });
      console.log(`✅ Order ${orderId} processed`);
    } catch (err) {
      console.error("Transaction failed:", err.message);
    } finally {
      dbSession.endSession();
    }
  }

  res.json({ received: true });
};

exports.createCheckoutSession = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;
    // items: [{ productId, color, size, qty }]

    if (!items?.length) return res.status(400).json({ message: "Cart is empty" });

    // Build order line items from the DATABASE, never trust client-sent prices
    const orderItems = [];
    const lineItems = [];

    for (const it of items) {
      const product = await Product.findById(it.productId);
      if (!product) return res.status(404).json({ message: `Product not found: ${it.productId}` });

      const variant = product.variants.find(v => v.color === it.color && v.size === it.size);
      if (!variant) return res.status(400).json({ message: `Variant not found for ${product.name}` });
      if (variant.stock < it.qty) return res.status(409).json({ message: `Not enough stock for ${product.name} (${it.color}/${it.size})` });

      const price = product.finalPrice; // server-computed, not client-supplied

      orderItems.push({
        product: product._id, name: product.name, image: product.images?.[0],
        color: it.color, size: it.size, price, qty: it.qty
      });

      lineItems.push({
        price_data: {
          currency: "usd",
          product_data: { name: `${product.name} (${it.color} / ${it.size})` },
          unit_amount: Math.round(price * 100) // Stripe wants cents
        },
        quantity: it.qty
      });
    }

    const subtotal = orderItems.reduce((s, i) => s + i.price * i.qty, 0);
    const shippingFee = 5;
    const total = subtotal + shippingFee;

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      subtotal, shippingFee, discount: 0, total,
      paymentStatus: "pending",
      status: "placed"
    });

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        ...lineItems,
        { price_data: { currency: "usd", product_data: { name: "Shipping" }, unit_amount: shippingFee * 100 }, quantity: 1 }
      ],
      success_url: `${process.env.CLIENT_URL}/order-success/${order._id}`,
      cancel_url: `${process.env.CLIENT_URL}/cart`,
      metadata: { orderId: order._id.toString() }
    });

    order.stripeSessionId = session.id;
    await order.save();

    res.json({ url: session.url });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.user.toString() !== req.user.id) return res.status(403).json({ message: "Not your order" });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};