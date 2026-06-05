import perfumeImg from "@/assets/prod-perfume.jpg";
import setImg from "@/assets/prod-set.jpg";
import facialImg from "@/assets/prod-facial.jpg";
import makeupImg from "@/assets/prod-makeup.jpg";
import promoImg from "@/assets/prod-promo.jpg";

import catPerfumes from "@/assets/cat-perfumes.jpg";
import catCosmetica from "@/assets/cat-cosmetica.jpg";
import catMaquillaje from "@/assets/cat-maquillaje.jpg";
import catCuidado from "@/assets/cat-cuidado.jpg";
import catRegalos from "@/assets/cat-regalos.jpg";

// Editable: cambiá este número por el real (formato internacional, sin + ni espacios)
export const WHATSAPP_NUMBER = "59899000000";
export const INSTAGRAM_URL = "https://instagram.com/niramperfumeria";
export const FACEBOOK_URL = "https://facebook.com/PerfumeriaNiram";
export const ADDRESS = "Av. 8 de Octubre 3622A, Montevideo";
export const NEIGHBORHOOD = "Unión, Montevideo";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Perfumería Niram, Av. 8 de Octubre 3622A, Montevideo");
export const MAPS_EMBED =
  "https://www.google.com/maps?q=" +
  encodeURIComponent("Av. 8 de Octubre 3622A, Montevideo, Uruguay") +
  "&output=embed";
export const LOGO_URL =
  "https://pub-f24c794dd2b44b4e8351b5f54de70b4a.r2.dev/niram_logo.webp";

export const waLink = (msg: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;

export const categories = [
  {
    name: "Perfumes importados",
    desc: "Fragancias femeninas y masculinas de las marcas más buscadas.",
    img: catPerfumes,
    msg: "Hola Niram! Quería consultar por perfumes importados.",
  },
  {
    name: "Cosmética",
    desc: "Cremas, serums y tratamientos para el cuidado de la piel.",
    img: catCosmetica,
    msg: "Hola Niram! Quería consultar por cosmética.",
  },
  {
    name: "Maquillaje",
    desc: "Labiales, sombras, bases y todo lo nuevo en color.",
    img: catMaquillaje,
    msg: "Hola Niram! Quería consultar por maquillaje.",
  },
  {
    name: "Cuidado personal",
    desc: "Cremas corporales, jabones, desodorantes y más.",
    img: catCuidado,
    msg: "Hola Niram! Quería consultar por cuidado personal.",
  },
  {
    name: "Regalos",
    desc: "Sets y combos listos para regalar en cualquier ocasión.",
    img: catRegalos,
    msg: "Hola Niram! Quería consultar por opciones de regalo.",
  },
];

export const featured = [
  {
    name: "Perfume destacado",
    tag: "Más vendido",
    desc: "Fragancia floral elegante, larga duración. Ideal para uso diario o salida.",
    img: perfumeImg,
    msg: "Hola Niram! Me interesa el perfume destacado de la web. ¿Está disponible?",
  },
  {
    name: "Set de regalo",
    tag: "Listo para regalar",
    desc: "Combo presentado en caja: perfume, crema y accesorio. Envoltura sin cargo.",
    img: setImg,
    msg: "Hola Niram! Quería info del set de regalo que están mostrando.",
  },
  {
    name: "Cosmética facial",
    tag: "Cuidado",
    desc: "Rutina básica: limpiador, serum y crema hidratante. Asesoramos según tu piel.",
    img: facialImg,
    msg: "Hola Niram! Me interesa la línea de cosmética facial. ¿Me asesoran?",
  },
  {
    name: "Maquillaje",
    tag: "Nuevo",
    desc: "Labiales, paletas y bases en tonos nude y clásicos para todos los días.",
    img: makeupImg,
    msg: "Hola Niram! Quería consultar por productos de maquillaje.",
  },
  {
    name: "Promoción especial",
    tag: "Oferta",
    desc: "Productos seleccionados con descuento esta semana. Consultá stock.",
    img: promoImg,
    msg: "Hola Niram! Quería saber qué promociones tienen activas.",
  },
];

export const trust = [
  {
    title: "Atención personalizada",
    desc: "Te ayudamos a elegir el producto justo para vos o para tu regalo.",
  },
  {
    title: "Variedad de productos",
    desc: "Perfumes, cosmética, maquillaje y cuidado personal en un solo lugar.",
  },
  {
    title: "Trayectoria en la zona",
    desc: "Una perfumería de Unión, con clientes que nos eligen hace años.",
  },
  {
    title: "Asesoramiento de fragancias",
    desc: "Te ayudamos a encontrar la fragancia que más te representa.",
  },
];
