"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface ArtisticShowcaseProps {
  imageSrc: string;
  title: string;
  subtitle: string;
  ctaLink: string;
  ctaText: string;
  align?: "left" | "right";
}

export function ArtisticShowcase({
  imageSrc,
  title,
  subtitle,
  ctaLink,
  ctaText,
  align = "left",
}: ArtisticShowcaseProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Very subtle parallax for the image
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  // Text moves slightly faster/differently for depth
  const textY = useTransform(scrollYProgress, [0, 1], ["20%", "-20%"]);

  return (
    <section 
        ref={containerRef}
        className="relative min-h-screen py-32 flex items-center overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className={cn(
            "flex flex-col gap-12 lg:gap-24 items-center",
             align === "right" ? "lg:flex-row-reverse" : "lg:flex-row"
        )}>
            
            {/* Image Block */}
            <div className="w-full lg:w-7/12 relative group h-[50vh] md:h-[60vh] lg:h-[80vh]">
                 <div className="absolute inset-0 bg-rich-black/10 z-10 transition-colors duration-700 group-hover:bg-transparent" />
                 <motion.div style={{ y }} className="w-full h-full relative overflow-hidden">
                     <Image
                        src={imageSrc}
                        alt={title}
                        fill
                        className="object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000 ease-out"
                        priority
                     />
                 </motion.div>
            </div>

            {/* Content Block */}
            <motion.div 
                className={cn(
                    "w-full lg:w-5/12 z-20 transition-all duration-500",
                    "lg:mix-blend-normal",
                    align === "right" ? "lg:text-right" : "lg:text-left",
                    "text-center py-12 lg:py-0"
                )}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
            >
                <motion.p 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-jade text-sm tracking-[0.4em] uppercase mb-6 font-semibold"
                >
                    {subtitle}
                </motion.p>
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="font-serif text-5xl md:text-7xl lg:text-8xl text-soft-white mb-8 leading-tight"
                >
                    {title}
                </motion.h2>
                <motion.div
                     initial={{ opacity: 0 }}
                     whileInView={{ opacity: 1 }}
                     transition={{ duration: 1, delay: 0.4 }}
                     viewport={{ once: true }}
                >
                     <Link 
                        href={ctaLink}
                        className={cn(
                            "inline-block text-xs font-bold tracking-widest uppercase text-soft-white border-b border-soft-white/30 pb-2 hover:text-jade hover:border-jade transition-all duration-300",
                        )}
                    >
                        {ctaText}
                    </Link>
                </motion.div>
            </motion.div>

        </div>
      </div>
      
      {/* Decorative vertical line */}
      <div 
        className={cn(
            "hidden lg:block absolute top-0 bottom-0 w-px bg-white/5",
            align === "left" ? "right-1/3" : "left-1/3"
        )} 
      />
    </section>
  );
}
