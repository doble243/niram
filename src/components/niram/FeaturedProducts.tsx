import { featured, waLink } from "@/lib/niram-data";
import { MessageCircle } from "lucide-react";

export function FeaturedProducts() {
  return (
    <section id="destacados" className="py-20 md:py-28 bg-gradient-to-b from-nude/15 via-background to-cream/10 border-y border-gold/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs tracking-[0.4em] font-semibold text-gold uppercase">Destacados</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 text-ink leading-tight">
            Productos destacados
          </h2>
          <p className="text-ink/70 mt-4 leading-relaxed font-sans text-sm md:text-base">
            Consultá disponibilidad, precio o variantes en un solo clic por WhatsApp.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((p) => (
            <article
              key={p.name}
              className="group rounded-2xl overflow-hidden bg-card border border-border/80 hover:border-gold/30 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rose/5 transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  loading="lazy"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out"
                />
                <span className="absolute top-4 left-4 text-[9px] tracking-[0.25em] uppercase bg-cream/95 text-gold font-bold px-3.5 py-1.5 rounded-full border border-gold/10 shadow-sm">
                  {p.tag}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-ink font-semibold group-hover:text-gold transition-colors duration-300">
                    {p.name}
                  </h3>
                  <p className="text-sm text-ink/70 mt-3 leading-relaxed">
                    {p.desc}
                  </p>
                </div>
                <a
                  href={waLink(p.msg)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-center gap-2.5 rounded-full border border-ink/90 bg-ink text-cream py-3 text-xs uppercase tracking-widest font-bold hover:bg-gold hover:border-gold transition-all duration-350 shadow-md shadow-ink/10 hover:shadow-gold/20"
                >
                  <MessageCircle className="size-4" />
                  Consultar por WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
