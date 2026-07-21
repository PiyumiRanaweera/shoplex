import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function ProductCard({ product, onAddToCart, onToggleWish, isWished }) {
  const { name, images, basePrice, finalPrice, discountPct, variants = [], ratingAvg, ratingCount } = product;
  const stock = variants.reduce((s, v) => s + v.stock, 0);
  const colors = [...new Map(variants.map(v => [v.color, v.colorHex])).entries()];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow group">
      <div className="relative aspect-square bg-gray-50">
        <img
          src={images?.[0]}
          alt={name}
          className="w-full h-full object-cover"
        />
        {discountPct > 0 && (
          <span className="absolute top-2 left-2 bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded-md">
            -{discountPct}%
          </span>
        )}
        {stock <= 5 && stock > 0 && (
          <span className="absolute top-2 right-2 bg-white/90 text-gray-700 text-xs font-semibold px-2 py-1 rounded-md">
            Only {stock} left
          </span>
        )}
        <button
          onClick={() => onToggleWish(product)}
          className="absolute bottom-2 right-2 bg-white rounded-full p-2 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className={`w-4 h-4 ${isWished ? "fill-rose-500 text-rose-500" : "text-gray-400"}`} />
        </button>
      </div>

      <div className="p-3">
        <Link to={`/products/${product.slug}`}>
          <h3 className="text-sm font-medium text-gray-800 truncate">{name}</h3>
        </Link>

        <div className="flex items-center gap-1 mt-1 text-xs text-gray-400">
          <span className="text-amber-400">★</span>
          <span>{ratingAvg?.toFixed(1) ?? "—"}</span>
          <span>({ratingCount ?? 0})</span>
        </div>

        {colors.length > 0 && (
          <div className="flex gap-1 mt-2">
            {colors.slice(0, 4).map(([color, hex]) => (
              <span key={color} title={color} className="w-3 h-3 rounded-full border border-gray-200" style={{ background: hex }} />
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-2">
          <div>
            <span className="text-sm font-bold text-gray-900">${finalPrice ?? basePrice}</span>
            {discountPct > 0 && (
              <span className="text-xs text-gray-400 line-through ml-1">${basePrice}</span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(product)}
            disabled={stock === 0}
            className="text-xs font-semibold bg-violet-600 text-white px-3 py-1.5 rounded-lg hover:bg-violet-700 disabled:bg-gray-200 disabled:text-gray-400"
          >
            {stock === 0 ? "Sold out" : "Add"}
          </button>
        </div>
      </div>
    </div>
  );
}