import { INSTAGRAM_URL, waLink } from "@/lib/niram-data";
import { Instagram, MessageCircle, ShoppingBag } from "lucide-react";

const steps = [
  {
    icon: Instagram,
    title: "Mirá nuestro Instagram",
    desc: "Subimos novedades, llegadas y promociones en @niramperfumeria.",
  },
  {
    icon: MessageCircle,
    title: "Consultá por WhatsApp",
    desc: "Te respondemos disponibilidad, precio y opciones similares.",
  },
  {
    icon: ShoppingBag,
    title: "Pasá a retirar",
    desc: "Coordinamos para que pases por el local en Av. 8 de Octubre.",
  },
];

export function InstagramFlow() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs tracking-[0.4em] font-semibold text-gold uppercase">Cómo comprar</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 text-ink leading-tight">
            Del Instagram a tu compra
          </h2>
          <p className="text-ink/70 mt-4 leading-relaxed font-sans text-sm md:text-base">
            Simple, directo y con asesoramiento real en todo momento.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-2xl bg-card border border-border/80 hover:border-gold/30 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rose/5 p-8 transition-all duration-500 overflow-hidden flex flex-col group"
            >
              {/* Huge Luxury Serif Digit */}
              <div className="absolute top-2 right-6 font-display text-7xl font-extralight text-gold/15 italic select-none group-hover:text-gold/25 transition-colors duration-500">
                0{i + 1}
              </div>
              <div className="size-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                <s.icon className="size-5 text-gold" />
              </div>
              <h3 className="font-display text-2xl text-ink font-semibold group-hover:text-gold transition-colors duration-300">
                {s.title}
              </h3>
              <p className="text-sm text-ink/70 mt-3 leading-relaxed font-sans">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12 flex flex-wrap justify-center gap-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-card px-6 py-3.5 text-xs uppercase tracking-widest font-bold text-ink hover:bg-nude/25 hover:border-gold/30 transition-all duration-350 shadow-sm"
          >
            <Instagram className="size-4 text-gold" /> @niramperfumeria
          </a>
          <a
            href={waLink("Hola Niram! Vi su Instagram y quería consultar.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-xs uppercase tracking-widest font-bold text-cream shadow-lg shadow-gold/20 hover:shadow-gold/35 hover:-translate-y-0.5 transition-all duration-350"
          >
            <MessageCircle className="size-4" /> Escribir ahora
          </a>
        </div>
      </div>
    </section>
  );
}
