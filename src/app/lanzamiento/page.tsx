import type { Metadata } from "next";
import { PanelLanzamiento } from "@/components/lanzamiento/PanelLanzamiento";
import { fechasLanzamiento } from "@/lib/acceso-anticipado";

export const metadata: Metadata = {
  title: { absolute: "Lanzamiento Colección Ensueño | Tonorosa by Leyar" },
  description: "La Colección Ensueño de Tonorosa by Leyar llega muy pronto. Ropa infantil hecha con cariño.",
  robots: { index: false, follow: false },
};

export default async function PaginaLanzamiento({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const { desde, lanzamiento } = fechasLanzamiento();
  return <PanelLanzamiento desde={desde} lanzamiento={lanzamiento} equipo={"equipo" in params} />;
}
