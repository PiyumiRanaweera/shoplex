import { useCart } from "../../context/CartContext";
import { X } from "lucide-react";

export default function CartDrawer({ open, onClose }) {
  const { cartItems, cartCount, subtotal, setQty, removeItem } = useCart();
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex justify-end" onClick={onClose}>
      <div className="w-full max-w-md bg-white h-full flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="font-semibold text-lg">Your cart ({cartCount})</h2>
          <button onClick={onClose}><X className="w-5 h-5 text-gray-400" /></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {cartItems.length === 0 ? (
            <div className="text-gray-400 text-sm text-center mt-10">Your cart is empty.</div>
          ) : cartItems.map(item => (
            <div key={item.key} className="flex gap-3 py-3 border-b border-gray-100">
              <img src={item.product.images?.[0]} alt={item.product.name} className="w-14 h-14 rounded-lg object-cover bg-gray-50" />
              <div className="flex-1">
                <div className="text-sm font-medium">{item.product.name}</div>
                <div className="text-xs text-gray-400">{item.color} / {item.size}</div>
                <div className="flex items-center gap-2 mt-1">
                  <button onClick={() => setQty(item.key, item.qty - 1)} className="w-6 h-6 border border-gray-200 rounded">−</button>
                  <span className="text-sm">{item.qty}</span>
                  <button onClick={() => setQty(item.key, item.qty + 1)} className="w-6 h-6 border border-gray-200 rounded">+</button>
                  <button onClick={() => removeItem(item.key)} className="text-xs text-rose-500 ml-2">Remove</button>
                </div>
              </div>
              <div className="text-sm font-semibold">${(item.product.finalPrice * item.qty).toFixed(2)}</div>
            </div>
          ))}
        </div>

        {cartItems.length > 0 && (
          <div className="p-5 border-t border-gray-100">
            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-500">Subtotal</span>
              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>
            <button className="w-full bg-violet-600 text-white font-semibold py-3 rounded-xl hover:bg-violet-700">
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
