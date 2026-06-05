import { categories, waLink } from "@/lib/niram-data";

export function Categories() {
  return (
    <section id="categorias" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs tracking-[0.4em] font-semibold text-gold uppercase">Categorías</span>
          <h2 className="font-display text-5xl md:text-6xl mt-4 text-ink leading-tight">
            Todo lo que buscás, en un solo lugar
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
          {categories.map((c) => (
            <a
              key={c.name}
              href={waLink(c.msg)}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl overflow-hidden bg-card border border-border/80 hover:border-gold/30 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rose/5 transition-all duration-500 flex flex-col"
            >
              <div className="aspect-square overflow-hidden relative">
                <img
                  src={c.img}
                  alt={c.name}
                  loading="lazy"
                  width={768}
                  height={768}
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl text-ink font-semibold group-hover:text-gold transition-colors duration-300">
                    {c.name}
                  </h3>
                  <p className="text-xs text-ink/65 mt-2 leading-relaxed line-clamp-2">
                    {c.desc}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
