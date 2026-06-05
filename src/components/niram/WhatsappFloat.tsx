import { waLink } from "@/lib/niram-data";
import { MessageCircle } from "lucide-react";

export function WhatsappFloat() {
  return (
    <a
      href={waLink("Hola Niram! Quería hacerles una consulta.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 group"
    >
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink text-cream text-xs px-3 py-1.5 opacity-0 group-hover:opacity-100 transition pointer-events-none">
        Escribinos
      </span>
      <span className="flex items-center justify-center size-14 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 hover:scale-105 transition">
        <MessageCircle className="size-7" />
      </span>
    </a>
  );
}
