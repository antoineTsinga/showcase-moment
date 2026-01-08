"use client";

import { ProductCard } from "./ProductCard";

const products = [
  {
    id: 1,
    brand: "Jade Prestige",
    name: "The Emperor",
    price: 350,
    imageSrc: "/assets/model-real-3.jpg", // Using real asset as placeholder for frame
  },
  {
    id: 2,
    brand: "Ray-Ban",
    name: "Wayfarer Classic",
    price: 180,
    imageSrc: "/assets/model-real-4.jpg",
  },
  {
    id: 3,
    brand: "Tom Ford",
    name: "Snowdon",
    price: 420,
    imageSrc: "/assets/model-real-5.jpg",
  },
   {
    id: 4,
    brand: "Jade Prestige",
    name: "Onyx Aviator",
    price: 320,
    imageSrc: "/assets/model-real-6.jpg",
  },
    {
    id: 5,
    brand: "Persol",
    name: "649 Series",
    price: 260,
    imageSrc: "/assets/model-real-7.jpg",
  },
   {
    id: 6,
    brand: "Oliver Peoples",
    name: "Gregory Peck",
    price: 380,
    imageSrc: "/assets/model-real-1.jpg",
  },
];

export function ProductGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          brand={product.brand}
          name={product.name}
          price={product.price}
          imageSrc={product.imageSrc}
        />
      ))}
    </div>
  );
}
