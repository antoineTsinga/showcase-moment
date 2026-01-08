"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface ModelCardProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  delay?: number;
}

export function ModelCard({ imageSrc, title, subtitle, delay = 0 }: ModelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      className="group relative h-[600px] w-full overflow-hidden cursor-pointer"
    >
      <div className="absolute inset-0 z-0 transition-transform duration-700 ease-out group-hover:scale-105">
        <Image
          src={imageSrc}
          alt={title}
          fill
          className="object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
        />
      </div>

      <div className="absolute inset-0 z-10 bg-linear-to-t from-rich-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-500" />

      <div className="absolute bottom-0 left-0 p-8 z-20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <h3 className="font-serif text-3xl text-soft-white mb-2 italic">{title}</h3>
        <p className="text-xs text-jade tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
          {subtitle}
        </p>
      </div>
    </motion.div>
  );
}
