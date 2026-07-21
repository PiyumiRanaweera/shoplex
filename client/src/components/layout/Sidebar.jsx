import { NavLink } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Home", to: "/" },
  { label: "Categories", to: "/categories" },
  { label: "Deals", to: "/deals" },
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Best Sellers", to: "/best-sellers" },
];

const ACCOUNT_ITEMS = [
  { label: "My Orders", to: "/orders" },
  { label: "Wishlist", to: "/wishlist" },
  { label: "Settings", to: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-60 shrink-0 bg-white border-r border-gray-100 h-screen sticky top-0 flex flex-col p-4">
      <div className="text-xl font-bold text-violet-600 mb-8 px-2">Shoplex</div>

      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm font-medium transition ${
                isActive ? "bg-violet-50 text-violet-700" : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-gray-100 my-4" />

      <nav className="flex flex-col gap-1">
        {ACCOUNT_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg text-sm font-medium transition ${
                isActive ? "bg-violet-50 text-violet-700" : "text-gray-600 hover:bg-gray-50"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto bg-violet-600 text-white rounded-xl p-4 text-sm">
        <div className="font-semibold mb-1">Summer Sale</div>
        <div className="opacity-90">Up to 50% off</div>
      </div>
    </aside>
  );
}