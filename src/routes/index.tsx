import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/niram/Header";
import { Hero } from "@/components/niram/Hero";
import { Categories } from "@/components/niram/Categories";
import { FeaturedProducts } from "@/components/niram/FeaturedProducts";
import { InstagramFlow } from "@/components/niram/InstagramFlow";
import { TrustBlock } from "@/components/niram/TrustBlock";
import { Location } from "@/components/niram/Location";
import { Contact } from "@/components/niram/Contact";
import { Footer } from "@/components/niram/Footer";
import { WhatsappFloat } from "@/components/niram/WhatsappFloat";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Perfumería Niram — Perfumes y cosmética en Unión, Montevideo" },
      {
        name: "description",
        content:
          "Perfumes importados, cosmética, maquillaje, cuidado personal y regalos en Unión, Montevideo. Atención personalizada. Consultá por WhatsApp.",
      },
      { property: "og:title", content: "Perfumería Niram — Unión, Montevideo" },
      {
        property: "og:description",
        content:
          "Perfumes, cosmética y cuidado personal en Av. 8 de Octubre 3622A. Consultá por WhatsApp.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <Categories />
        <FeaturedProducts />
        <InstagramFlow />
        <TrustBlock />
        <Location />
        <Contact />
      </main>
      <Footer />
      <WhatsappFloat />
    </div>
  );
}
