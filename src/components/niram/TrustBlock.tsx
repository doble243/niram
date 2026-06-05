import { trust } from "@/lib/niram-data";
import { Sparkles, Package, MapPin, Heart } from "lucide-react";

const icons = [Sparkles, Package, MapPin, Heart];

export function TrustBlock() {
  return (
    <section className="py-20 md:py-28 bg-cream/40 border-t border-gold/5">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs tracking-[0.4em] font-semibold text-gold uppercase">Por qué Niram</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 text-ink leading-tight">
            Una perfumería con la atención que merecés
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {trust.map((t, i) => {
            const Icon = icons[i];
            return (
              <div
                key={t.title}
                className="rounded-2xl bg-card border border-border/80 p-8 hover:border-gold/30 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rose/5 transition-all duration-500 flex flex-col group"
              >
                <div className="size-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors duration-300">
                  <Icon className="size-5 text-gold" />
                </div>
                <h3 className="font-display text-2xl text-ink font-semibold group-hover:text-gold transition-colors duration-300">
                  {t.title}
                </h3>
                <p className="text-sm text-ink/70 mt-3 leading-relaxed font-sans">
                  {t.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
