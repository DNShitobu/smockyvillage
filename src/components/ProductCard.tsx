"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { Product } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0]);
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative overflow-hidden bg-gray-100 rounded-2xl card-hover">
        {/* Image */}
        <div className="aspect-[4/5] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.newArrival && (
            <span className="bg-[#00BCE7] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              New
            </span>
          )}
          {product.bestSeller && (
            <span className="bg-[#FFE100] text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              Best Seller
            </span>
          )}
        </div>

        {/* Quick Add Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {/* Variant Selector */}
          <div className="flex flex-wrap gap-2 mb-3">
            {product.variants.map((variant) => (
              <button
                key={variant}
                onClick={() => setSelectedVariant(variant)}
                className={`px-3 py-1 text-sm font-medium rounded-full transition-all ${
                  selectedVariant === variant
                    ? "bg-white text-black"
                    : "bg-white/20 text-white hover:bg-white/40"
                }`}
              >
                {variant}
              </button>
            ))}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-3 rounded-full font-semibold flex items-center justify-center gap-2 transition-all ${
              added
                ? "bg-[#75D96A] text-white"
                : "bg-[#FFE100] hover:bg-[#FFD700] text-black"
            }`}
          >
            {added ? (
              <>
                <Check size={20} />
                Added!
              </>
            ) : (
              <>
                <Plus size={20} />
                Quick Add
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 space-y-1">
        <p className="text-xs text-gray-500 uppercase tracking-wider">
          {product.category}
        </p>
        <h3 className="font-semibold text-lg text-gray-900 group-hover:text-[#E74683] transition-colors">
          {product.name}
        </h3>
        <p className="text-lg font-bold text-gray-900">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </motion.div>
  );
}
