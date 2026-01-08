import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductGrid } from "@/components/ProductGrid";

export default function Shop() {
  return (
    <main className="min-h-screen bg-rich-black text-soft-white selection:bg-jade selection:text-white">
      <Navbar />

      <section className="pt-32 pb-16 px-6">
        <div className="container mx-auto">
          <header className="mb-16 text-center">
             <h1 className="font-serif text-4xl md:text-6xl text-soft-white mb-4">La Collection</h1>
             <p className="text-soft-white/60 tracking-widest uppercase text-sm">Sélectionné pour les Visionnaires</p>
          </header>
          
          <ProductGrid />
        </div>
      </section>

      <Footer />
    </main>
  );
}
