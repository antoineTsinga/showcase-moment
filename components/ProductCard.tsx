"use client";

import Image from "next/image";
import { ShoppingBag } from "lucide-react";

interface ProductCardProps {
  imageSrc: string;
  brand: string;
  name: string;
  price: number;
}

export function ProductCard({ imageSrc, brand, name, price }: ProductCardProps) {
  return (
    <div className="group relative bg-white/2 border border-white/5 hover:border-jade/50 transition-all duration-300">
      <div className="relative aspect-4/3 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-4 right-4 translate-y-12 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
            <button className="bg-jade text-soft-white p-3 rounded-full hover:bg-jade-light transition-colors">
                <ShoppingBag size={18} />
            </button>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-jade text-xs tracking-widest uppercase mb-2">{brand}</p>
        <h3 className="font-serif text-xl text-soft-white mb-2">{name}</h3>
        <p className="text-soft-white/70 font-sans">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}
