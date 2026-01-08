"use client";

import { useState } from "react";
import { ProductCard } from "./ProductCard";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

// Expanded Mock Data
const products = [
  { id: 1, brand: "Cartier", name: "The Emperor", price: 350, category: "Solaire", imageSrc: "/assets/model-real-3.jpg" },
  { id: 2, brand: "Ray-Ban", name: "Wayfarer Classic", price: 180, category: "Solaire", imageSrc: "/assets/model-real-4.jpg" },
  { id: 3, brand: "Tom Ford", name: "Snowdon", price: 420, category: "Optique", imageSrc: "/assets/model-real-5.jpg" },
  { id: 4, brand: "Celine", name: "Onyx Aviator", price: 320, category: "Solaire", imageSrc: "/assets/model-real-6.jpg" },
  { id: 5, brand: "Persol", name: "649 Series", price: 260, category: "Solaire", imageSrc: "/assets/model-real-7.jpg" },
  { id: 6, brand: "Oliver Peoples", name: "Gregory Peck", price: 380, category: "Optique", imageSrc: "/assets/model-real-1.jpg" },
  { id: 7, brand: "Cartier", name: "Emerald Vision", price: 290, category: "Optique", imageSrc: "/assets/model-real-2.jpg" },
  { id: 8, brand: "Gucci", name: "Oversized Square", price: 450, category: "Solaire", imageSrc: "/assets/model-real-3.jpg" },
];

const brands = ["Tous", "Cartier", "Celine", "Ray-Ban", "Tom Ford", "Persol", "Oliver Peoples", "Gucci"];
const categories = ["Tous", "Solaire", "Optique"];

export function ProductGrid() {
  const [activeBrand, setActiveBrand] = useState("Tous");
  const [activeCategory, setActiveCategory] = useState("Tous");

  const filteredProducts = products.filter((product) => {
    const brandMatch = activeBrand === "Tous" || product.brand === activeBrand;
    const categoryMatch = activeCategory === "Tous" || product.category === activeCategory;
    return brandMatch && categoryMatch;
  });

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12 border-b border-white/10 pb-8">
        
        {/* Brand Filter */}
        <div className="flex flex-wrap gap-4 md:gap-8">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => setActiveBrand(brand)}
              className={cn(
                "text-sm uppercase tracking-widest transition-colors duration-300",
                activeBrand === brand ? "text-jade font-bold" : "text-soft-white/50 hover:text-soft-white"
              )}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Category Toggles (Simple) */}
        <div className="flex gap-4">
             {categories.map((cat) => (
                 <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={cn(
                        "px-4 py-2 border text-xs font-bold uppercase tracking-widest transition-all",
                         activeCategory === cat 
                            ? "bg-soft-white text-rich-black border-soft-white" 
                            : "bg-transparent text-soft-white border-white/20 hover:border-white"
                    )}
                 >
                     {cat}
                 </button>
             ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16"
      >
        <AnimatePresence>
          {filteredProducts.map((product) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={product.id}
            >
              <ProductCard
                brand={product.brand}
                name={product.name}
                price={product.price}
                imageSrc={product.imageSrc}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      
      {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-soft-white/40 italic">
              Aucun produit trouvé correspondant à vos critères.
          </div>
      )}
    </div>
  );
}
