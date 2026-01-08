import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VideoSection } from "@/components/VideoSection";
import { ModelOverlay } from "@/components/ModelOverlay";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-rich-black text-soft-white selection:bg-jade selection:text-white">
      <Navbar />
      
      {/* Hero Section with Video Background and Main Title */}
      <VideoSection videoSrc="/assets/video-bg.mov" overlayOpacity={0.4}>
        <div className="text-center px-4">
             <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl text-soft-white mb-6 tracking-widest uppercase animate-fade-in-up">
              Jade <span className="text-jade block md:inline">Prestige</span>
            </h1>
            <p className="text-sm md:text-lg tracking-[0.3em] text-soft-white/80 uppercase mb-12 animate-fade-in-up delay-200">
              The Art of Vision
            </p>
            <Link 
                href="/shop" 
                className="inline-flex items-center gap-2 border border-soft-white/30 px-12 py-4 text-xs font-bold tracking-widest hover:bg-jade hover:border-jade transition-all duration-300 uppercase animate-fade-in-up delay-500"
            >
                Shop Collection <ArrowRight size={16} />
            </Link>
        </div>
      </VideoSection>

      {/* Model Section 1 */}
      <section className="relative h-screen w-full overflow-hidden bg-rich-black flex items-center justify-center">
         <ModelOverlay imageSrc="/assets/model-real-1.jpg" alt="Jade Prestige Eyewear Model" position="left" />
         <div className="absolute right-10 md:right-32 top-1/2 transform -translate-y-1/2 text-right max-w-md z-20">
            <h2 className="font-serif text-4xl md:text-6xl text-soft-white mb-4">Midnight Series</h2>
            <p className="text-sm tracking-widest text-soft-white/80 uppercase mb-8">Unapologetic Elegance</p>
            <Link 
                href="/shop" 
                className="inline-block border-b border-jade pb-1 text-xs font-bold tracking-widest uppercase hover:text-jade transition-colors"
            >
                Discover the Look
            </Link>
         </div>
      </section>

      {/* Model Section 2 */}
       <section className="relative h-screen w-full overflow-hidden bg-rich-black flex items-center justify-center">
         <ModelOverlay imageSrc="/assets/model-real-2.jpg" alt="Jade Prestige Eyewear Model" position="right" />
          <div className="absolute left-10 md:left-32 top-1/2 transform -translate-y-1/2 text-left max-w-md z-20">
            <h2 className="font-serif text-4xl md:text-6xl text-soft-white mb-4">Heritage</h2>
            <p className="text-sm tracking-widest text-soft-white/80 uppercase mb-8">Timeless Italian Craftsmanship</p>
             <Link 
                href="/shop" 
                 className="inline-block border-b border-jade pb-1 text-xs font-bold tracking-widest uppercase hover:text-jade transition-colors"
            >
                View Details
            </Link>
         </div>
      </section>

      <Footer />
    </main>
  );
}
