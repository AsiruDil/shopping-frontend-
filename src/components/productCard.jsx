import { useState } from "react";
import { FiHeart } from "react-icons/fi";

export default function ProductCard({ product }) {
  console.log(product)
  const [liked, setLiked] = useState(false);

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition">
      <div className="relative aspect-[4/5] bg-peach">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => setLiked(!liked)}
          aria-label="Add to wishlist"
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center hover:scale-105 transition"
        >
          <FiHeart
            size={14}
            className={liked ? "text-accent fill-accent" : "text-secondary"}
          />
        </button>
      </div>
      <div className="p-3">
        <h3 className="text-xs font-semibold text-secondary truncate">{product.name}</h3>
        <p className="text-xs text-secondary/70 mt-1">Rs.{product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}