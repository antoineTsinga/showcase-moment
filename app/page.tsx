import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { VideoSection } from "@/components/VideoSection";
import { ArtisticShowcase } from "@/components/ArtisticShowcase";
import { PrescriptionSection } from "@/components/PrescriptionSection";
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
              Moment
            </h1>
            <p className="text-sm md:text-lg tracking-[0.3em] text-soft-white/80 uppercase mb-12 animate-fade-in-up delay-200">
              L&apos;Art de la Vision
            </p>
            <Link 
                href="/shop" 
                className="group inline-flex items-center gap-2 border border-soft-white/30 px-12 py-4 text-xs font-bold tracking-widest hover:bg-jade hover:border-jade transition-all duration-300 uppercase animate-fade-in-up delay-500"
            >
                Voir la Collection <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
        </div>
      </VideoSection>

      {/* Artistic Showcase 1: Midnight Series */}
      <ArtisticShowcase
        imageSrc="/assets/model-real-1.jpg"
        title="Série Minuit"
        subtitle="Élégance Sans Compromis"
        ctaLink="/shop"
        ctaText="Découvrir le Look"
        align="left"
      />

       {/* Prescription Services */}
       <PrescriptionSection />

      {/* Artistic Showcase 2: Heritage */}
      <ArtisticShowcase
        imageSrc="/assets/model-real-2.jpg"
        title="Héritage"
        subtitle="Savoir-faire Intemporel"
        ctaLink="/shop"
        ctaText="Voir les Détails"
        align="right"
      />

      <Footer />
    </main>
  );
}
