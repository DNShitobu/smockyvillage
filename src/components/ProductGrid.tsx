"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { products, collections } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const [activeTab, setActiveTab] = useState("featured");
  const [scrollPosition, setScrollPosition] = useState(0);

  const filteredProducts = products.filter((product) => {
    if (activeTab === "featured") return product.featured;
    if (activeTab === "new") return product.newArrival;
    if (activeTab === "bestsellers") return product.bestSeller;
    return true;
  });

  const scroll = (direction: "left" | "right") => {
    const container = document.getElementById("product-scroll");
    if (container) {
      const scrollAmount = direction === "left" ? -300 : 300;
      container.scrollBy({ left: scrollAmount, behavior: "smooth" });
      setScrollPosition(container.scrollLeft);
    }
  };

  return (
    <section id="shop" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Shop All</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Browse our complete collection of exclusive merchandise
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-gray-100 rounded-full p-1">
            {collections.map((collection) => (
              <button
                key={collection.id}
                onClick={() => setActiveTab(collection.id)}
                className={`px-6 py-3 rounded-full font-semibold text-sm uppercase tracking-wider transition-all ${
                  activeTab === collection.id
                    ? "bg-black text-white shadow-lg"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                {collection.name}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-end gap-2 mb-6">
          <button
            onClick={() => scroll("left")}
            className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center hover:border-black hover:bg-black hover:text-white transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        {/* Products Grid - Scrollable */}
        <div
          id="product-scroll"
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 pb-4"
          style={{
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          }}
        >
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="btn-secondary px-10 py-4 rounded-full text-lg inline-flex items-center gap-2">
            View All Products
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
