import { INSTAGRAM_URL, MAPS_URL, waLink } from "@/lib/niram-data";
import { Instagram, MessageCircle, Navigation } from "lucide-react";

export function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-ink text-cream border-t border-gold/15 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(186,153,101,0.08),transparent_60%)] pointer-events-none" />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 text-center relative z-10">
        <span className="text-xs tracking-[0.4em] font-semibold text-gold uppercase">Contacto</span>
        <h2 className="font-display text-5xl md:text-6xl mt-4 text-cream leading-tight">
          ¿Te ayudamos a elegir?
        </h2>
        <p className="text-cream/75 mt-4 max-w-xl mx-auto leading-relaxed font-sans text-sm md:text-base">
          Escribinos por WhatsApp o seguinos en Instagram. Te respondemos a la brevedad con asesoramiento personalizado, disponibilidad y precios.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={waLink("Hola Niram! Quería hacerles una consulta.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-4 text-xs uppercase tracking-widest font-bold text-cream shadow-xl shadow-gold/25 hover:shadow-gold/45 hover:-translate-y-0.5 transition-all duration-350"
          >
            <MessageCircle className="size-4" /> WhatsApp
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-gold/40 bg-transparent px-7 py-4 text-xs uppercase tracking-widest font-bold text-gold hover:bg-gold hover:text-cream hover:-translate-y-0.5 transition-all duration-350"
          >
            <Instagram className="size-4" /> @niramperfumeria
          </a>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-cream/20 bg-transparent px-7 py-4 text-xs uppercase tracking-widest font-bold text-cream hover:bg-cream/10 hover:-translate-y-0.5 transition-all duration-350"
          >
            <Navigation className="size-4" /> Cómo llegar
          </a>
        </div>
      </div>
    </section>
  );
}
