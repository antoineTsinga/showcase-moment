"use client";

import { ModelCard } from "./ModelCard";

const collections = [
  {
    imageSrc: "/assets/model-1.png",
    title: "The Obsidian",
    subtitle: "Midnight Collection",
  },
  {
    imageSrc: "/assets/model-2.png",
    title: "Jade Emperor",
    subtitle: "Heritage Series",
  },
  {
    imageSrc: "/assets/model-1.png",
    title: "Noir Classique",
    subtitle: "Signature Line",
  },
  {
    imageSrc: "/assets/model-2.png",
    title: "Verde Vision",
    subtitle: "Limited Edition",
  },
];

export function ModelGallery() {
  return (
    <section id="collections" className="py-24 bg-rich-black">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="font-serif text-4xl text-soft-white mb-4">The Collection</h2>
          <div className="h-0.5 w-12 bg-jade mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map((item, index) => (
            <div key={index} className={index % 2 === 1 ? "md:mt-16" : ""}>
                 <ModelCard
                  imageSrc={item.imageSrc}
                  title={item.title}
                  subtitle={item.subtitle}
                  delay={index * 0.2}
                />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
