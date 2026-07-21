import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductBySlug, getRelatedProducts } from "../api/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { Heart, ChevronLeft } from "lucide-react";

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [color, setColor] = useState(null);
  const [size, setSize] = useState(null);
  const { addToCart } = useCart();
  const { toggleWish, isWished } = useWishlist();

  useEffect(() => {
    getProductBySlug(slug).then(p => {
      setProduct(p);
      setColor(p.variants[0]?.color);
      setSize(p.variants[0]?.size);
    });
    getRelatedProducts(slug).then(setRelated);
  }, [slug]);

  if (!product) return <div className="text-gray-400">Loading…</div>;

  const colors = [...new Map(product.variants.map(v => [v.color, v.colorHex])).entries()];
  const sizesForColor = product.variants.filter(v => v.color === color).map(v => v.size);
  const activeVariant = product.variants.find(v => v.color === color && v.size === size);
  const stock = activeVariant?.stock ?? 0;

  return (
    <div>
      <Link to="/" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-gray-800 mb-4">
        <ChevronLeft className="w-4 h-4" /> Back to shop
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden">
          <img src={product.images?.[0]} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <span className="text-xs font-semibold uppercase text-violet-600 tracking-wide">{product.category}</span>
          <h1 className="text-2xl font-semibold text-gray-900 mt-1">{product.name}</h1>

          <div className="flex items-center gap-1 mt-2 text-sm text-gray-400">
            <span className="text-amber-400">★</span>
            <span>{product.ratingAvg?.toFixed(1) ?? "—"}</span>
            <span>({product.ratingCount ?? 0} reviews)</span>
          </div>

          <p className="text-gray-500 text-sm mt-4 leading-relaxed">{product.description}</p>

          <div className="flex items-baseline gap-2 mt-5">
            <span className="text-2xl font-bold text-gray-900">${product.finalPrice}</span>
            {product.discountPct > 0 && (
              <span className="text-sm text-gray-400 line-through">${product.basePrice}</span>
            )}
          </div>

          {/* Color picker */}
          <div className="mt-6">
            <div className="text-xs font-semibold text-gray-500 mb-2">Color: {color}</div>
            <div className="flex gap-2">
              {colors.map(([c, hex]) => (
                <button
                  key={c}
                  onClick={() => { setColor(c); setSize(null); }}
                  className={`w-8 h-8 rounded-full border-2 ${color === c ? "border-violet-600" : "border-gray-200"}`}
                  style={{ background: hex }}
                  title={c}
                />
              ))}
            </div>
          </div>

          {/* Size picker */}
          <div className="mt-5">
            <div className="text-xs font-semibold text-gray-500 mb-2">Size</div>
            <div className="flex gap-2 flex-wrap">
              {sizesForColor.map(s => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-3 py-1.5 rounded-lg text-sm border ${
                    size === s ? "bg-gray-900 text-white border-gray-900" : "border-gray-200 text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 text-sm">
            {stock === 0 ? (
              <span className="text-rose-500 font-medium">Out of stock</span>
            ) : stock <= 5 ? (
              <span className="text-rose-500 font-medium">Only {stock} left</span>
            ) : (
              <span className="text-emerald-600 font-medium">{stock} in stock</span>
            )}
          </div>

          <div className="flex gap-3 mt-6">
            <button
              onClick={() => addToCart(product, color, size)}
              disabled={stock === 0}
              className="flex-1 bg-violet-600 text-white font-semibold py-3 rounded-xl hover:bg-violet-700 disabled:bg-gray-200 disabled:text-gray-400"
            >
              {stock === 0 ? "Sold out" : "Add to cart"}
            </button>
            <button
              onClick={() => toggleWish(product)}
              className="w-12 h-12 flex items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-50"
            >
              <Heart className={`w-5 h-5 ${isWished(product._id) ? "fill-rose-500 text-rose-500" : "text-gray-400"}`} />
            </button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-14">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Pairs well with</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map(p => (
              <Link key={p._id} to={`/products/${p.slug}`} className="bg-white rounded-xl border border-gray-100 p-3 hover:shadow-md transition-shadow">
                <div className="aspect-square bg-gray-50 rounded-lg overflow-hidden mb-2">
                  <img src={p.images?.[0]} alt={p.name} className="w-full h-full object-cover" />
                </div>
                <div className="text-sm font-medium text-gray-800 truncate">{p.name}</div>
                <div className="text-sm font-bold text-gray-900">${p.finalPrice}</div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
