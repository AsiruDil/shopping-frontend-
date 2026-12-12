import { useState } from "react";
import { FiHeart, FiShoppingCart } from "react-icons/fi";

export default function ProductCard({ product }) {
  
    const discountPercentage = product.labelledPrice > product.price
    ? Math.round(
        ((product.labelledPrice - product.price) / product.labelledPrice) * 100
      )
    : 0;


  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition">
      <div className="relative aspect-[4/5] bg-peach">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover"
        />
         {discountPercentage > 0 && (
          <div className="absolute top-2 right-2 bg-accent text-white text-xs font-bold px-2 py-1 rounded-full shadow-sm">
            {discountPercentage}%
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-xs font-semibold text-secondary truncate">{product.name}</h3>
        <p className="text-xs text-secondary/70 mt-1">Rs.{product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}