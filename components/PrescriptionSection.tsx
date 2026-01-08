"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Eye } from "lucide-react";

export function PrescriptionSection() {
  return (
    <section className="py-32 bg-linear-to-b from-rich-black to-[#050505] text-soft-white relative overflow-hidden">
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mr-auto text-left relative pl-0 md:pl-10">
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="flex justify-start mb-8"
            >
                <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center bg-white/5 backdrop-blur-sm">
                    <Eye size={24} className="text-jade" />
                </div>
            </motion.div>

            <motion.h2 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className="font-serif text-4xl md:text-6xl mb-8"
            >
                Services Optiques Sur Mesure
            </motion.h2>

            <motion.p 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                viewport={{ once: true }}
                className="text-soft-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl font-sans"
            >
                Votre vision mérite la même attention aux détails que votre style.
                Nos montures sont conçues pour être équipées de verres correcteurs de haute qualité
                par nos maîtres opticiens, vous assurant une clarté et un confort parfaits.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                viewport={{ once: true }}
            >
                <Link 
                    href="/shop"
                    className="inline-block border-b border-jade pb-1 text-xs font-bold tracking-[0.2em] uppercase hover:text-jade transition-colors"
                >
                    En Savoir Plus
                </Link>
            </motion.div>
        </div>
      </div>
    </section>
  );
}
