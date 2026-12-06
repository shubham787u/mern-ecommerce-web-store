// import React from "react";
import { FiShoppingCart, FiStar } from "react-icons/fi";
const ProductCard = ({ product }) => {
  return (
    <div
      key={product.id}
      className="bg-card rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition duration-300"
    >
      <div className="relative">
        <img
          src={`https://images.unsplash.com/${product.image}?w=500&h=400&fit=crop`}
          alt={product.name}
          className="w-full h-36 sm:h-52 object-cover"
        />

        <span className="absolute top-3 left-3 bg-accent text-white text-xs px-3 py-1 rounded-full">
          Local Pick
        </span>
      </div>

      <div className="p-3 sm:p-5">
        <p className="text-xs text-gray-500">{product.category}</p>

        <h3 className="font-bold text-gray-900 mt-2">{product.name}</h3>

        <div className="flex items-center gap-1 mt-2 text-yellow-500 text-sm">
          <FiStar fill="currentColor" />
          <span className="text-gray-600">{product.rating}</span>
        </div>

        <div className="flex items-center gap-2 mt-3">
          <span className="text-lg font-bold text-gray-900">
            ₹{product.price}
          </span>
          <span className="text-sm text-gray-400 line-through">
            ₹{product.oldPrice}
          </span>
        </div>

        <button className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl mt-4 text-sm font-semibold hover:bg-secondary hover:cursor-pointer transition">
          <FiShoppingCart />
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
