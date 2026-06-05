import heroImg from "@/assets/hero-perfumes.jpg";
import { waLink } from "@/lib/niram-data";
import { MessageCircle, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-6 pb-12 md:pt-12 md:pb-20">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-cream via-background to-nude/20" />
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 md:py-20 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div className="space-y-8 animate-elegant-in">
          <div className="space-y-4">
            <span className="inline-block text-xs tracking-[0.4em] font-semibold text-gold uppercase">
              Perfumería en Unión · Montevideo
            </span>
            <h1 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.95] text-ink tracking-tight">
              Perfumería <span className="italic font-normal text-gold-gradient">Niram</span>
            </h1>
          </div>
          <p className="text-base md:text-lg text-ink/75 leading-relaxed max-w-md font-sans">
            Descubrí la magia de las fragancias más selectas y la alta cosmética en la Unión. Te brindamos asesoramiento experto y atención exclusiva.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <a
              href={waLink("Hola Niram! Quería hacerles una consulta sobre productos.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full bg-gold px-7 py-4 text-xs uppercase tracking-widest font-bold text-cream shadow-xl shadow-gold/25 hover:shadow-gold/40 hover:-translate-y-0.5 hover:opacity-95 transition-all duration-350"
            >
              <MessageCircle className="size-4" />
              Consultar por WhatsApp
            </a>
            <a
              href="#destacados"
              className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-card px-7 py-4 text-xs uppercase tracking-widest font-bold text-ink hover:bg-nude/25 hover:border-gold/30 hover:-translate-y-0.5 transition-all duration-350"
            >
              Ver destacados
              <ArrowDown className="size-4 animate-bounce" />
            </a>
          </div>
        </div>
        <div className="relative justify-self-center w-full max-w-lg md:max-w-none">
          <div className="relative gold-frame rounded-3xl animate-elegant-in" style={{ animationDelay: "200ms" }}>
            <div className="absolute -inset-6 rounded-[2rem] bg-rose/10 blur-3xl -z-10" />
            <img
              src={heroImg}
              alt="Frascos de perfume sobre fondo crema"
              width={1280}
              height={960}
              className="rounded-3xl shadow-2xl shadow-rose/10 w-full h-auto object-cover aspect-[5/4] transition duration-700 hover:scale-[1.02]"
            />
            
            {/* Elegant Floating Badge */}
            <div className="absolute -bottom-6 -left-6 z-10 size-28 rounded-full bg-cream border border-gold/20 flex flex-col items-center justify-center text-center shadow-xl shadow-gold/5 animate-float">
              <span className="text-[10px] tracking-[0.2em] uppercase font-bold text-gold">100%</span>
              <span className="font-display text-sm font-bold text-ink italic">Original</span>
              <span className="text-[8px] tracking-widest uppercase font-semibold text-ink/65">Garantido</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
