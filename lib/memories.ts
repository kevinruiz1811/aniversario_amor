/**
 * Recuerdos del recorrido — para agregar más:
 * 1. Coloca la imagen o video en `public/images/2026/` (ej. `marzo.jpeg` o `clip.mp4`).
 * 2. Añade un objeto nuevo al array `memories` abajo (mantén el orden cronológico).
 *
 * `kind`: "image" | "video"
 * Las rutas usan `/images/2026/` (ajusta el año en carpeta y en `src` si cambias de año).
 */

export type Memory = {
  id: string;
  /** Etiqueta corta del momento (mes, fecha o título) */
  label: string;
  /** Título del recuerdo */
  title: string;
  /** Mensaje o dedicatoria */
  message: string;
  src: string;
  kind: "image" | "video";
  /** Texto alternativo para imágenes (accesibilidad) */
  alt?: string;
};

export const memories: Memory[] = [
  {
    id: "agosto",
    label: "Agosto",
    title: "Donde empezó a brillar todo",
    message:
      "Esa primera foto juntos: tu risa, tu pelo rizado, y la certeza de que quería quedarme a tu lado.",
    src: "/images/2026/agosto.jpeg",
    kind: "image",
    alt: "Yenny y Kevin, primer selfie sonriendo juntos",
  },
  {
    id: "septiembre",
    label: "Septiembre",
    title: "Cada día un poco más tuyo",
    message:
      "Mes de descubrirnos: conversaciones que se alargan y ganas de repetir cada instante.",
    src: "/images/2026/septiembre.jpeg",
    kind: "image",
    alt: "Momento compartido en septiembre",
  },
  {
    id: "octubre",
    label: "Octubre",
    title: "Recuerdos que abrigan",
    message:
      "Octubre nos regaló escenas para guardar: tu mirada, nuestros planes, la vida pintándose de nosotros.",
    src: "/images/2026/octubre.jpeg",
    kind: "image",
    alt: "Recuerdo de octubre",
  },
  {
    id: "noviembre",
    label: "Noviembre",
    title: "Un segundo en movimiento",
    message:
      "A veces el amor no cabe en una foto: por eso guardamos este video — risas, gestos, nosotros.",
    src: "/images/2026/noviembre.mp4",
    kind: "video",
  },
  {
    id: "diciembre",
    label: "Diciembre",
    title: "Fin de año, corazón lleno",
    message:
      "Cerramos el año sabiendo que lo mejor no fue la fiesta, sino tenerte cerca.",
    src: "/images/2026/diciembre.jpeg",
    kind: "image",
    alt: "Recuerdo de diciembre",
  },
  {
    id: "enero",
    label: "Enero",
    title: "Un año nuevo contigo",
    message:
      "Enero trajo propósitos nuevos, pero el más claro sigue siendo amarte mejor cada día.",
    src: "/images/2026/enero.jpeg",
    kind: "image",
    alt: "Recuerdo de enero",
  },
  {
    id: "enero-2",
    label: "Enero",
    title: "Más instantes del mismo mes",
    message:
      "No hay límite de fotos cuando cada una dice te quiero de otra forma.",
    src: "/images/2026/enero2.jpeg",
    kind: "image",
    alt: "Otro momento especial de enero",
  },
  {
    id: "febrero",
    label: "Febrero",
    title: "Siete meses y un futuro por escribir",
    message:
      "Gracias, Yenny, por estos meses que se sienten como el comienzo de todo lo bueno que viene.",
    src: "/images/2026/febrero.jpeg",
    kind: "image",
    alt: "Recuerdo reciente de febrero",
  },
];

export const partnerName = "Mi amor hermosa y consentida, Yenny";
export const partnerFirstName = "Yenny";
