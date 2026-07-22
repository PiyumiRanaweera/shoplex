import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getOrderById } from "../api/orders";
import { CheckCircle } from "lucide-react";

export default function OrderSuccess() {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getOrderById(orderId)
      .then(setOrder)
      .catch(() => setError("Couldn't load your order details."));
  }, [orderId]);

  if (error) return <div className="text-center text-rose-500 mt-16">{error}</div>;
  if (!order) return <div className="text-center text-gray-400 mt-16">Loading your order…</div>;

  return (
    <div className="max-w-lg mx-auto mt-12 bg-white rounded-2xl border border-gray-100 p-8 text-center">
      <CheckCircle className="w-14 h-14 text-emerald-500 mx-auto mb-4" />
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Order placed!</h1>
      <p className="text-sm text-gray-400 mb-6">Order #{order._id.slice(-8).toUpperCase()}</p>

      <div className="text-left border-t border-gray-100 pt-4">
        {order.items.map((item, i) => (
          <div key={i} className="flex justify-between text-sm py-1.5">
            <span>{item.name} ({item.color}/{item.size}) × {item.qty}</span>
            <span className="font-medium">${(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="border-t border-gray-100 mt-3 pt-3 flex justify-between font-semibold">
        <span>Total</span>
        <span>${order.total.toFixed(2)}</span>
      </div>

      <div className="mt-3 text-sm">
        Status: <span className={order.paymentStatus === "paid" ? "text-emerald-600 font-medium" : "text-amber-500 font-medium"}>
          {order.paymentStatus}
        </span>
      </div>

      <Link to="/orders" className="inline-block mt-6 bg-violet-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-violet-700">
        View my orders
      </Link>
    </div>
  );
}