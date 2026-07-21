import { useEffect, useState } from "react";
import { getProducts } from "../api/products";
import ProductCard from "../components/product/ProductCard";
import { useCart } from "../context/CartContext";

const CATEGORIES = ["All", "Fashion", "Beauty", "Electronics", "Home & Living", "Sports"];

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useCart();

  useEffect(() => {
    setLoading(true);
    getProducts({ category: category === "All" ? undefined : category })
      .then(data => setProducts(data.products))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, [category]);

  const toggleWish = (product) => {
    setWishlist(w => w.some(p => p._id === product._id)
      ? w.filter(p => p._id !== product._id)
      : [...w, product]);
  };

  const addToCartFromCard = (product) => {
    const firstVariant = product.variants[0];
    addToCart(product, firstVariant.color, firstVariant.size);
  };

  return (
    <div>
      <h1 className="text-xl font-semibold text-gray-900 mb-1">Best Deals for You</h1>
      <p className="text-sm text-gray-400 mb-4">{products.length} products</p>

      <div className="flex gap-2 mb-6 flex-wrap">
        {CATEGORIES.map(c => (
          <button
            key={c}
            onClick={() => setCategory(c)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition ${
              category === c
                ? "bg-gray-900 text-white border-gray-900"
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-gray-400 text-sm">Loading products…</div>
      ) : products.length === 0 ? (
        <div className="text-gray-400 text-sm">No products found in this category.</div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map(p => (
            <ProductCard
              key={p._id}
              product={p}
              onAddToCart={addToCartFromCard}
              onToggleWish={toggleWish}
              isWished={wishlist.some(w => w._id === p._id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
