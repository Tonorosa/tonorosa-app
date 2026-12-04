import type { Metadata } from "next";
import Image from "next/image";
import { Contenedor } from "@/components/ui/Contenedor";
import { obtenerConfiguracion } from "@/lib/datos/tienda";

export const metadata: Metadata = {
  title: "Guía de tallas",
  description: "Medidas de pecho, cintura y cadera para elegir la talla de tu niña, de la 2 a la 12.",
  alternates: { canonical: "/guia-de-tallas" },
};

const TALLAS = ["Talla 2", "Talla 4", "Talla 6", "Talla 8", "Talla 10", "Talla 12"];

const FILAS = [
  { medida: "Contorno de pecho", corta: "Pecho", valores: [58, 62, 64, 72, 76, 80] },
  { medida: "Contorno de cintura", corta: "Cintura", valores: [52, 54, 56, 60, 63, 65] },
  { medida: "Contorno de cadera", corta: "Cadera", valores: [64, 68, 72, 76, 80, 84] },
];

const PASOS = [
  {
    titulo: "Contorno de pecho",
    imagen: "/guia-tallas/pecho.jpg",
    texto:
      "Coloca la cinta métrica alrededor de la parte más amplia del pecho, pasando por debajo de las axilas. Mantén la cinta recta y sin apretar.",
  },
  {
    titulo: "Contorno de cintura",
    imagen: "/guia-tallas/cintura.jpg",
    texto:
      "Mide alrededor de la parte más estrecha del torso, generalmente un poco por encima del ombligo. Mantén la cinta ajustada suavemente.",
  },
  {
    titulo: "Contorno de cadera",
    imagen: "/guia-tallas/cadera.jpg",
    texto:
      "Coloca la cinta métrica alrededor de la parte más amplia de las caderas, asegurándote de que esté nivelada.",
  },
];

export default async function PaginaGuiaTallas() {
  const { whatsapp } = await obtenerConfiguracion();

  return (
    <Contenedor className="py-10 md:py-14">
      <h1 className="text-center font-display text-3xl leading-tight text-cafe md:text-4xl">Guía de tallas</h1>

      <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <Image
          src="/guia-tallas/nina.png"
          alt="Niña con vestido rosado de pie, de frente"
          width={324}
          height={914}
          className="mx-auto hidden h-[440px] w-auto lg:block"
        />
        <div className="min-w-0">
          <div className="rounded-lg border border-borde md:hidden">
            <table className="w-full border-collapse text-center text-sm">
              <caption className="sr-only">Medidas por talla, en centímetros</caption>
              <thead>
                <tr className="bg-rosa-suave">
                  <th scope="col" className="border border-borde p-2.5 font-bold text-cafe">
                    Talla
                  </th>
                  {FILAS.map((f) => (
                    <th key={f.corta} scope="col" className="border border-borde p-2.5 font-bold text-cafe">
                      {f.corta}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {TALLAS.map((talla, i) => (
                  <tr key={talla} className="bg-surface">
                    <th scope="row" className="border border-borde bg-rosa-suave p-2.5 font-bold text-cafe">
                      {talla}
                    </th>
                    {FILAS.map((f) => (
                      <td key={f.corta} className="border border-borde p-2.5 text-cafe">
                        {f.valores[i]}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="hidden overflow-x-auto rounded-lg border border-borde md:block">
            <table className="w-full min-w-136 border-collapse text-center text-sm md:text-base">
              <caption className="sr-only">Medidas por talla, en centímetros</caption>
              <thead>
                <tr className="bg-rosa-suave">
                  <th scope="col" className="border border-borde p-3 text-left font-bold text-cafe">
                    Medidas
                  </th>
                  {TALLAS.map((talla) => (
                    <th key={talla} scope="col" className="border border-borde p-3 font-bold text-cafe">
                      {talla}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {FILAS.map((fila) => (
                  <tr key={fila.medida} className="bg-surface">
                    <th scope="row" className="border border-borde bg-rosa-suave p-3 text-left font-bold text-cafe">
                      {fila.medida}
                    </th>
                    {fila.valores.map((valor, i) => (
                      <td key={TALLAS[i]} className="border border-borde p-3 text-cafe">
                        {valor}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-sm text-tenue">Valores tomados en centímetros (cm).</p>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-center font-display text-2xl leading-tight text-cafe md:text-3xl">Cómo tomar las medidas</h2>
        <ul className="mt-8 grid gap-6 md:grid-cols-3">
          {PASOS.map((paso) => (
            <li key={paso.titulo} className="flex flex-col items-center rounded-lg border border-borde bg-surface p-6 text-center">
              <Image
                src={paso.imagen}
                alt=""
                width={400}
                height={400}
                className="size-40 rounded-full object-cover md:size-44"
              />
              <h3 className="mt-4 font-label font-semibold text-lg text-cafe">{paso.titulo}</h3>
              <p className="mt-2 text-base leading-relaxed text-cafe">{paso.texto}</p>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 text-center text-base text-cafe">
        ¿Tienes dudas con la talla?{" "}
        <a
          href={`https://wa.me/${whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-rosa-accion underline underline-offset-4 hover:text-rosa-hover"
        >
          Escríbenos por WhatsApp
        </a>{" "}
        y te ayudamos a elegir.
      </p>
    </Contenedor>
  );
}
