import { LOGO_URL, waLink } from "@/lib/niram-data";
import { MessageCircle } from "lucide-react";

const links = [
  { href: "#categorias", label: "Categorías" },
  { href: "#destacados", label: "Destacados" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 glassmorphic border-b border-gold/10 shadow-sm shadow-gold/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-20 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 transition hover:opacity-90">
          <img src={LOGO_URL} alt="Perfumería Niram" className="h-10 w-auto" />
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-ink/90">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover-underline-elegant hover:text-gold font-medium tracking-wide transition-colors duration-300">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href={waLink("Hola Niram! Quería hacerles una consulta.")}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:inline-flex items-center gap-2.5 rounded-full border border-gold bg-transparent px-5 py-2 text-xs uppercase tracking-widest font-bold text-gold hover:bg-gold hover:text-cream transition-all duration-300 shadow-sm hover:shadow-gold/15"
        >
          <MessageCircle className="size-4" />
          WhatsApp
        </a>
      </div>
    </header>
  );
}
