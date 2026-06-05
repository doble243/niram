import { ADDRESS, FACEBOOK_URL, INSTAGRAM_URL, LOGO_URL } from "@/lib/niram-data";
import { Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-gold/15 bg-ink text-cream/70">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-4">
          <img src={LOGO_URL} alt="Perfumería Niram" className="h-12 w-auto" />
          <div className="text-sm">
            <div className="text-cream font-semibold tracking-wide font-sans">Perfumería Niram</div>
            <div className="text-cream/60 mt-0.5 font-sans">{ADDRESS}</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="size-11 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-cream transition-all duration-350 text-gold"
          >
            <Instagram className="size-4" />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="size-11 rounded-full border border-gold/20 flex items-center justify-center hover:bg-gold hover:border-gold hover:text-cream transition-all duration-350 text-gold"
          >
            <Facebook className="size-4" />
          </a>
        </div>
        <div className="text-xs text-cream/40 font-sans">
          © {new Date().getFullYear()} Perfumería Niram. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
