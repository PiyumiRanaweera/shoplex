const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    name:  String,   // snapshots — frozen at purchase time
    image: String,
    color: String,
    size:  String,
    price: Number,
    qty:   { type: Number, min: 1 }
  }],
  shippingAddress: {
    line1: String, city: String, postalCode: String, phone: String
  },
  subtotal:    Number,
  shippingFee: { type: Number, default: 0 },
  discount:    { type: Number, default: 0 },
  total:       Number,
  paymentStatus:   { type: String, enum: ["pending", "paid", "failed"], default: "pending" },
  stripeSessionId: String,
  status: { type: String, enum: ["placed", "processing", "shipped", "delivered"], default: "placed" },
  statusHistory: [{
    status: String,
    at: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);