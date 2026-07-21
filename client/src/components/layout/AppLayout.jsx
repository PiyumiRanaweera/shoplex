import { useState } from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";
import CartDrawer from "../cart/CartDrawer";
import { Outlet } from "react-router-dom";

export default function AppLayout() {
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <div className="flex bg-gray-50 min-h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header onCartClick={() => setCartOpen(true)} />
        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}
