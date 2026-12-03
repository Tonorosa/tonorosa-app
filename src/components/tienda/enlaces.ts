export const ENLACES_TIENDA = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/catalogo", etiqueta: "Catálogo" },
  { href: "/guia-de-tallas", etiqueta: "Guía de tallas" },
  { href: "/nosotros", etiqueta: "Nosotros" },
  { href: "/politicas", etiqueta: "Políticas" },
];

export const ENLACE_ASESORIA = (n: string) => `https://wa.me/${n}`;

export function esActivo(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}
