import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyOrders } from "../api/orders";
import OrderTimeline from "../components/order/OrderTimeline";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMyOrders().then(setOrders).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-gray-400">Loading your orders…</div>;
  if (orders.length === 0) return (
    <div className="text-center mt-16">
      <p className="text-gray-400 mb-3">No orders yet.</p>
      <Link to="/" className="text-violet-600 font-medium">Start shopping →</Link>
    </div>
  );

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-6">My orders</h1>
      <div className="flex flex-col gap-4">
        {orders.map(order => (
          <div key={order._id} className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="font-semibold text-gray-900">#{order._id.slice(-8).toUpperCase()}</div>
                <div className="text-xs text-gray-400">
                  {new Date(order.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </div>
              </div>
              <div className="text-right">
                <div className="font-semibold">${order.total.toFixed(2)}</div>
                <div className="text-xs text-gray-400">{order.paymentStatus}</div>
              </div>
            </div>

            <div className="text-sm text-gray-500 mb-4">
              {order.items.map(i => `${i.name} (${i.color}/${i.size}) ×${i.qty}`).join(", ")}
            </div>

            <OrderTimeline status={order.status} statusHistory={order.statusHistory} />
          </div>
        ))}
      </div>
    </div>
  );
}