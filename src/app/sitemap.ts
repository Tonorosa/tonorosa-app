import type { MetadataRoute } from "next";
import { obtenerColecciones, obtenerProductos } from "@/lib/datos/tienda";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const [productos, colecciones] = await Promise.all([obtenerProductos(), obtenerColecciones()]);

  return [
    { url: `${base}/`, priority: 1 },
    { url: `${base}/catalogo`, priority: 0.9 },
    { url: `${base}/guia-de-tallas`, priority: 0.5 },
    { url: `${base}/nosotros`, priority: 0.5 },
    { url: `${base}/politicas`, priority: 0.5 },
    ...colecciones.map((c) => ({ url: `${base}/colecciones/${c.slug}`, priority: 0.8 })),
    ...productos.map((p) => ({
      url: `${base}/producto/${p.slug}`,
      lastModified: new Date(p.creadoEn),
      priority: 0.8,
    })),
  ];
}
