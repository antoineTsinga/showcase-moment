import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-rich-black text-soft-white py-12 border-t border-white/5">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-70 hover:opacity-100 transition-opacity duration-500">
        <p>&copy; {new Date().getFullYear()} Moment. Tous droits réservés.</p>
        <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-jade transition-colors">Confidentialité</a>
             <a href="#" className="hover:text-jade transition-colors">Termes</a>
        </div>
      </div>
    </footer>
  );
}
