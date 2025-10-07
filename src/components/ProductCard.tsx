import React from "react";
import type { ProductType } from "../types/product-types";

type ProductCardProps = {
  product: ProductType;
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="hover:scale-103 duration-300 cursor-pointer hover:shadow-md transition relative">
      {/* Label */}
      {product.label && (
        <span
          className={`absolute top-2 left-2 text-xs font-semibold px-2 py-1 ${
            product.label === "HOT"
              ? "bg-red-500 text-white"
              : "bg-blue-500 text-white"
          }`}
        >
          {product.label}
        </span>
      )}

      {/* Image */}
      <img
        src={product.img}
        alt={product.name}
        className="w-full h-80 object-cover"
      />

      {/* Info */}
      <div className="p-4">
        <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-2">{product.category}</p>
        <div className="flex items-center gap-2">
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
          <span className="text-black font-bold text-sm">
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
