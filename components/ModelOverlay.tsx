"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface ModelOverlayProps {
  imageSrc: string;
  alt: string;
  position?: "left" | "right" | "center";
}

export function ModelOverlay({ imageSrc, alt, position = "center" }: ModelOverlayProps) {
  const positionClasses = {
    left: "justify-start pl-8 md:pl-20",
    right: "justify-end pr-8 md:pr-20",
    center: "justify-center",
  };

  return (
    <div className={`w-full h-full flex items-end pb-0 ${positionClasses[position]}`}>
      <motion.div
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative h-[80vh] w-full md:w-[40vw]"
      >
        <Image
          src={imageSrc}
          alt={alt}
          fill
          className="object-contain object-bottom"
          priority
        />
      </motion.div>
    </div>
  );
}
