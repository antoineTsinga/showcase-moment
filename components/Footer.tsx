import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-rich-black text-soft-white py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-70 hover:opacity-100 transition-opacity duration-500">
        <div className="mb-4 md:mb-0">
          <span className="font-serif text-lg tracking-widest uppercase">
            Jade Prestige
          </span>
        </div>
        <div className="text-xs tracking-widest uppercase">
          &copy; {new Date().getFullYear()} All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
