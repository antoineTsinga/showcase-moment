"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Slow Zoom Effect to Simulate Video vibe */}
      <motion.div
        initial={{ scale: 1 }}
        animate={{ scale: 1.1 }}
        transition={{ duration: 20, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/assets/hero-bg.png"
          alt="Luxury Villa Background"
          fill
          className="object-cover opacity-60"
          priority
        />
      </motion.div>

      {/* Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-linear-to-b from-rich-black/30 via-transparent to-rich-black/90 pointer-events-none" />

      {/* Content */}
      <div className="relative z-20 text-center px-4">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-serif text-5xl md:text-8xl lg:text-9xl text-soft-white mb-6 tracking-widest uppercase"
        >
          Jade <span className="text-jade block md:inline">Prestige</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-sm md:text-lg tracking-[0.3em] text-soft-white/80 uppercase mb-12"
        >
          The Art of Vision
        </motion.p>
        
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
        >
             <a href="#collections" className="inline-block border border-soft-white/30 px-12 py-4 text-xs font-bold tracking-widest hover:bg-jade hover:border-jade transition-all duration-300 uppercase">
                View Collection
             </a>
        </motion.div>
      </div>
    </section>
  );
}
