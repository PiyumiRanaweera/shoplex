import { useEffect, useState } from "react";
import {
  getAdminStats, getAllOrders, advanceOrder,
  getInventory, updateVariantStock, updateProductPricing, toggleProductActive
} from "../api/admin";

const STATUSES = ["placed", "processing", "shipped", "delivered"];

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    Promise.all([getAdminStats(), getAllOrders(), getInventory()])
      .then(([s, o, inv]) => { setStats(s); setOrders(o); setInventory(inv); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleAdvance = async (id) => {
    await advanceOrder(id);
    load();
  };

  const handleStockChange = async (productId, variantId, newStock) => {
    await updateVariantStock(productId, variantId, newStock);
    load();
  };

  const handlePriceChange = async (productId, basePrice, discountPct) => {
    await updateProductPricing(productId, basePrice, discountPct);
    load();
  };

  const handleToggleActive = async (productId) => {
    await toggleProductActive(productId);
    load();
  };
  // ... rest of component (loading check, StatCard grid, Orders table) stays exactly the same
  if (loading) return <div className="text-gray-400">Loading dashboard…</div>;

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-6">Admin dashboard</h1>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <StatCard label="Revenue" value={`$${stats.revenue.toFixed(2)}`} />
        <StatCard label="Orders" value={stats.orderCount} />
        <StatCard label="Units in stock" value={stats.unitsInStock} />
        <StatCard label="Low stock items" value={stats.lowStockCount} warn={stats.lowStockCount > 0} />
      </div>

      <h2 className="text-lg font-semibold text-gray-900 mb-3">Orders</h2>
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 text-xs uppercase text-gray-400">
            <tr>
                <th className="text-left px-4 py-3">Order</th>
                <th className="text-left px-4 py-3">Customer</th>
                <th className="text-left px-4 py-3">Total</th>
                <th className="text-left px-4 py-3">Payment</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="px-4 py-3"></th>
            </tr>
            </thead>
            <tbody>
            {orders.map(o => (
                <tr key={o._id} className="border-t border-gray-100">
                <td className="px-4 py-3 font-medium">#{o._id.slice(-8).toUpperCase()}</td>
                <td className="px-4 py-3 text-gray-500">{o.user?.name} ({o.user?.email})</td>
                <td className="px-4 py-3">${o.total.toFixed(2)}</td>
                <td className="px-4 py-3">
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    o.paymentStatus === "paid" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                    }`}>
                    {o.paymentStatus}
                    </span>
                </td>
                <td className="px-4 py-3 capitalize">{o.status}</td>
                <td className="px-4 py-3">
                    {o.status !== "delivered" && o.paymentStatus === "paid" && (
                    <button
                        onClick={() => handleAdvance(o._id)}
                        className="text-xs font-semibold bg-violet-600 text-white px-3 py-1.5 rounded-lg hover:bg-violet-700"
                    >
                        Advance → {STATUSES[STATUSES.indexOf(o.status) + 1]}
                    </button>
                    )}
                </td>
                </tr>
            ))}
            </tbody>
        </table>
            <h2 className="text-lg font-semibold text-gray-900 mb-3 mt-8">Inventory</h2>
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
    <table className="w-full text-sm">
        <thead className="bg-gray-50 text-xs uppercase text-gray-400">
        <tr>
            <th className="text-left px-4 py-3">Product</th>
            <th className="text-left px-4 py-3">Variant</th>
            <th className="text-left px-4 py-3">Price</th>
            <th className="text-left px-4 py-3">Discount %</th>
            <th className="text-left px-4 py-3">Stock</th>
            <th className="text-left px-4 py-3">Health</th>
            <th className="px-4 py-3"></th>
        </tr>
        </thead>
        <tbody>
        {inventory.map(product => (
            <ProductInventoryRows
            key={product._id}
            product={product}
            onStockChange={handleStockChange}
            onPriceChange={handlePriceChange}
            onToggleActive={handleToggleActive}
            />
        ))}
        </tbody>
    </table>
    </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, warn }) {
  return (
    <div className={`rounded-2xl border p-4 ${warn ? "bg-rose-50 border-rose-200" : "bg-white border-gray-100"}`}>
      <div className={`text-2xl font-bold ${warn ? "text-rose-600" : "text-gray-900"}`}>{value}</div>
      <div className="text-xs text-gray-400 mt-1">{label}</div>
    </div>
  );
}

function ProductInventoryRows({ product, onStockChange, onPriceChange, onToggleActive }) {
  const [basePrice, setBasePrice] = useState(product.basePrice);
  const [discountPct, setDiscountPct] = useState(product.discountPct);

  const savePricing = () => {
    if (basePrice !== product.basePrice || discountPct !== product.discountPct) {
      onPriceChange(product._id, basePrice, discountPct);
    }
  };

  return product.variants.map((variant, i) => (
    <tr key={variant._id} className={`border-t border-gray-100 ${!product.isActive ? "opacity-40" : ""}`}>
      {i === 0 && (
        <td className="px-4 py-3 font-medium" rowSpan={product.variants.length}>{product.name}</td>
      )}
      <td className="px-4 py-3 text-gray-500">{variant.color} / {variant.size}</td>
      {i === 0 && (
        <>
          <td className="px-4 py-3" rowSpan={product.variants.length}>
            <input
              type="number" step="0.01" value={basePrice}
              onChange={e => setBasePrice(e.target.value)}
              onBlur={savePricing}
              className="w-20 border border-gray-200 rounded-lg px-2 py-1 text-sm"
            />
          </td>
          <td className="px-4 py-3" rowSpan={product.variants.length}>
            <input
              type="number" min="0" max="90" value={discountPct}
              onChange={e => setDiscountPct(e.target.value)}
              onBlur={savePricing}
              className="w-16 border border-gray-200 rounded-lg px-2 py-1 text-sm"
            />
          </td>
        </>
      )}
      <td className="px-4 py-3">
        <input
          type="number" min="0" defaultValue={variant.stock}
          onBlur={e => {
            const newStock = Number(e.target.value);
            if (newStock !== variant.stock) onStockChange(product._id, variant._id, newStock);
          }}
          className="w-16 border border-gray-200 rounded-lg px-2 py-1 text-sm"
        />
      </td>
      <td className="px-4 py-3">
        {variant.stock === 0 ? (
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-rose-50 text-rose-600">Out</span>
        ) : variant.stock <= 5 ? (
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-amber-50 text-amber-600">Low</span>
        ) : (
          <span className="text-xs font-semibold px-2 py-1 rounded-full bg-emerald-50 text-emerald-600">Healthy</span>
        )}
      </td>
      {i === 0 && (
        <td className="px-4 py-3" rowSpan={product.variants.length}>
          <button
            onClick={() => onToggleActive(product._id)}
            className="text-xs font-semibold border border-gray-200 px-3 py-1.5 rounded-lg hover:bg-gray-50"
          >
            {product.isActive ? "Unlist" : "Relist"}
          </button>
        </td>
      )}
    </tr>
  ));
}