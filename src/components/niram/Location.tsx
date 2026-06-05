import { ADDRESS, MAPS_EMBED, MAPS_URL, NEIGHBORHOOD } from "@/lib/niram-data";
import { MapPin, Navigation } from "lucide-react";

export function Location() {
  return (
    <section id="ubicacion" className="py-20 md:py-28 bg-background border-t border-gold/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        <div>
          <span className="text-xs tracking-[0.4em] font-semibold text-gold uppercase">Ubicación</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 text-ink leading-tight">
            Visitanos en la Unión
          </h2>
          <p className="text-ink/75 mt-4 leading-relaxed max-w-md font-sans text-sm md:text-base">
            Estamos ubicados en una zona accesible sobre la Avenida 8 de Octubre. Vení a conocer nuestra boutique, experimentar las fragancias y recibir atención personalizada.
          </p>
          <div className="mt-8 space-y-4">
            <div className="flex items-start gap-3.5">
              <div className="size-10 rounded-xl bg-gold/10 flex items-center justify-center shrink-0">
                <MapPin className="size-5 text-gold" />
              </div>
              <div>
                <div className="text-ink font-semibold tracking-wide font-sans">{ADDRESS}</div>
                <div className="text-sm text-ink/60 mt-0.5 font-sans">{NEIGHBORHOOD}</div>
              </div>
            </div>
          </div>
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-ink text-cream px-7 py-4 text-xs uppercase tracking-widest font-bold hover:bg-gold transition-all duration-350 shadow-md shadow-ink/10 hover:shadow-gold/25"
          >
            <Navigation className="size-4" /> Cómo llegar
          </a>
        </div>
        <div className="rounded-3xl overflow-hidden border border-border/80 shadow-2xl shadow-rose/5 aspect-[4/3] hover:shadow-gold/10 transition-shadow duration-500">
          <iframe
            src={MAPS_EMBED}
            title="Ubicación Perfumería Niram"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
