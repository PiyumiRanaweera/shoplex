import { createContext, useContext, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // key: `${productId}-${color}-${size}` → { product, color, size, qty }
  const [items, setItems] = useState({});

  const addToCart = (product, color, size, qty = 1) => {
    const variant = product.variants.find(v => v.color === color && v.size === size);
    if (!variant || variant.stock === 0) return;

    const key = `${product._id}-${color}-${size}`;
    setItems(prev => {
      const existingQty = prev[key]?.qty || 0;
      const newQty = Math.min(existingQty + qty, variant.stock); // never exceed stock
      return { ...prev, [key]: { product, color, size, qty: newQty } };
    });
  };

  const setQty = (key, qty) => {
    setItems(prev => {
      if (qty <= 0) { const { [key]: _, ...rest } = prev; return rest; }
      const item = prev[key];
      const variant = item.product.variants.find(v => v.color === item.color && v.size === item.size);
      return { ...prev, [key]: { ...item, qty: Math.min(qty, variant.stock) } };
    });
  };

  const removeItem = (key) => setQty(key, 0);
  const clearCart = () => setItems({});

  const cartItems = Object.entries(items).map(([key, val]) => ({ key, ...val }));
  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0);
  const subtotal = cartItems.reduce((s, i) => s + i.product.finalPrice * i.qty, 0);

  return (
    <CartContext.Provider value={{ cartItems, cartCount, subtotal, addToCart, setQty, removeItem, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);