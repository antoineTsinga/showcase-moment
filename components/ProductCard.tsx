"use client";

import Link from "next/link";
import Image from "next/image";
import { Plus } from "lucide-react";

interface ProductCardProps {
  brand: string;
  name: string;
  price: number;
  imageSrc: string;
}

export function ProductCard({ brand, name, price, imageSrc }: ProductCardProps) {
  return (
    <div className="group cursor-pointer">
      {/* Image Container */}
      <div className="relative aspect-3/4 w-full overflow-hidden bg-white/5 mb-4">
        <Image
          src={imageSrc}
          alt={`${brand} - ${name}`}
          fill
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Quick Add Overlay (Desktop) / Action Bar (Mobile) */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-300">
             <button className="w-full bg-soft-white/90 backdrop-blur-md text-rich-black py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-jade hover:text-white transition-colors flex items-center justify-center gap-2">
                <Plus size={12} /> Ajouter au Panier
             </button>
        </div>
      </div>
      <div className="text-center">
        <p className="text-jade text-[10px] tracking-[0.2em] uppercase mb-2">{brand}</p>
        <h3 className="font-serif text-lg text-soft-white mb-2">{name}</h3>
        <p className="text-soft-white/70 font-sans text-sm">${price.toFixed(2)}</p>
      </div>
    </div>
  );
}
