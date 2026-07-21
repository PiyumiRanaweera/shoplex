import { Search, Heart, Bell, ShoppingCart } from "lucide-react";

export default function Header({ cartCount = 0 }) {
  return (
    <header className="h-16 flex items-center gap-4 px-6 border-b border-gray-100 bg-white sticky top-0 z-10">
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          placeholder="Search products, brands..."
          className="w-full pl-9 pr-4 py-2 rounded-full bg-gray-50 text-sm outline-none focus:ring-2 focus:ring-violet-200"
        />
      </div>
      <div className="flex-1" />
      <button className="p-2 rounded-full hover:bg-gray-50"><Heart className="w-5 h-5 text-gray-500" /></button>
      <button className="p-2 rounded-full hover:bg-gray-50"><Bell className="w-5 h-5 text-gray-500" /></button>
      <button className="relative p-2 rounded-full hover:bg-gray-50">
        <ShoppingCart className="w-5 h-5 text-gray-500" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-violet-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </button>
      <div className="w-8 h-8 rounded-full bg-gray-200" />
    </header>
  );
}