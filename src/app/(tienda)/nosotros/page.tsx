import type { Metadata } from "next";
import Image from "next/image";
import { Flower2, Gem, HandHeart, Heart, Sparkles, Star } from "lucide-react";
import { Decor } from "@/components/decor/Decor";
import { Contenedor } from "@/components/ui/Contenedor";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Vestimos la infancia con dulzura, creatividad y detalles que hacen florecer sonrisas. Conoce la marca Tonorosa by Leyar.",
  alternates: { canonical: "/nosotros" },
};

const VALORES = [
  { nombre: "Amor", frase: "Cada prenda se crea con dedicación y cariño.", Icono: Heart },
  { nombre: "Creatividad", frase: "Diseños especiales que expresan alegría e imaginación.", Icono: Sparkles },
  { nombre: "Calidad", frase: "Cuidamos los materiales, acabados y cada detalle.", Icono: Gem },
  { nombre: "Delicadeza", frase: "Celebramos la dulzura y la magia de la infancia.", Icono: Flower2 },
  { nombre: "Compromiso", frase: "Trabajamos con responsabilidad para nuestras familias y clientas.", Icono: HandHeart },
  { nombre: "Originalidad", frase: "Buscamos que cada diseño tenga un sello propio.", Icono: Star },
];

const CLASE_H2 = "font-display text-2xl leading-tight text-cafe md:text-3xl";
const CLASE_P = "mt-4 text-base leading-relaxed text-cafe";
const CLASE_FOTO = "mx-auto aspect-[4/5] w-full max-w-sm rounded-lg object-cover lg:max-w-none";

export default function PaginaNosotros() {
  return (
    <Contenedor className="py-10 md:py-14">
      <header className="text-center">
        <p className="font-script text-3xl text-rosa-accion md:text-4xl">Un jardín de emociones</p>
        <h1 className="mt-2 font-display text-4xl leading-tight text-cafe md:text-5xl">Nosotros</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg text-tenue">
          Vestimos la infancia con dulzura, creatividad y detalles que hacen florecer sonrisas.
        </p>
      </header>

      <div className="mx-auto mt-10 max-w-5xl">
        <section className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <Image
            src="/nosotros/1.jpg"
            alt="Niñas con conjuntos Tonorosa junto a un oso de peluche"
            width={900}
            height={1125}
            sizes="(min-width: 1024px) 480px, 100vw"
            className={CLASE_FOTO}
          />
          <div>
            <h2 className={CLASE_H2}>Una marca que nace de un sueño y crece con cada niña</h2>
            <p className={CLASE_P}>
              TonoRosa nace de la ilusión de crear algo especial para las niñas: una marca que combine el encanto de la moda con el valor de acompañar una de las etapas más importantes de la vida.
            </p>
            <p className={CLASE_P}>
              Creemos que cada niña tiene una personalidad propia, gustos que evolucionan y una manera única de descubrir el mundo. Por eso, nuestra propuesta busca acompañarlas en cada etapa de su infancia, creando prendas que reflejen quiénes son, respeten su edad y les permitan disfrutar cada momento sin adelantarse a vivir el siguiente.
            </p>
          </div>
        </section>

        <Decor variant="separador-flores" className="mx-auto my-12 w-64 max-w-full" />

        <section className="grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-12">
          <Image
            src="/nosotros/2.jpg"
            alt="Niñas con enterizos Tonorosa sosteniendo un globo"
            width={900}
            height={1125}
            sizes="(min-width: 1024px) 480px, 100vw"
            className={`${CLASE_FOTO} lg:order-2`}
          />
          <div className="lg:order-1">
          <h2 className={CLASE_H2}>Nuestra manera de entender la moda infantil</h2>
          <p className={CLASE_P}>En TonoRosa creemos que la ropa infantil debe ser tan especial como la infancia misma.</p>
          <p className={CLASE_P}>
            Diseñamos y confeccionamos prendas para niñas de 2 a 12 años, combinando creatividad, delicadeza, comodidad y calidad. Cada diseño busca encontrar el equilibrio entre las tendencias, los detalles que enamoran y la naturalidad que caracteriza a cada etapa.
          </p>
          <p className={CLASE_P}>
            Nos importa que las prendas no solo sean bonitas, sino que también permitan jugar, explorar, moverse y disfrutar con libertad. Queremos ofrecer opciones que acompañen sus gustos, reflejen su personalidad y les permitan sentirse cómodas, seguras y auténticas.
          </p>
          </div>
        </section>
      </div>

      <blockquote className="mx-auto my-14 max-w-2xl text-center font-script text-3xl text-rosa-accion md:my-16 md:text-4xl">
        Porque crecer no significa dejar de ser niña, y cada etapa merece ser vivida y celebrada a su propio ritmo.
      </blockquote>

      <section>
        <h2 className={`${CLASE_H2} text-center`}>Lo que nos inspira y nos define</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {VALORES.map(({ nombre, frase, Icono }) => (
            <li
              key={nombre}
              className="flex flex-col items-center rounded-lg border border-borde bg-surface p-4 text-center sm:p-6"
            >
              <span className="flex size-12 items-center justify-center rounded-full bg-rosa-suave">
                <Icono className="size-6 text-rosa-accion" aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-label text-sm font-bold uppercase tracking-widest text-cafe">{nombre}</h3>
              <p className="mt-2 text-sm leading-relaxed text-tenue">{frase}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="mx-auto mt-12 max-w-3xl">
        <Decor variant="separador-flores" className="mx-auto mb-10 w-64 max-w-full" />
        <section>
          <h2 className={CLASE_H2}>Gracias por ser parte de nuestro jardín</h2>
          <p className={CLASE_P}>
            Nos emociona acompañar a tantas niñas en sus historias, descubrir sus personalidades y ser parte de esos momentos que hacen especial cada etapa de su infancia.
          </p>
          <p className={CLASE_P}>
            Porque en este jardín no hay dos flores iguales y cada una tiene su propio tiempo para florecer.
          </p>
        </section>
        <div className="mt-10 text-center">
          <p className="font-script text-3xl text-rosa-accion md:text-4xl">Donde cada niña florece con su propio estilo.</p>
          <p className="mt-3 text-base font-semibold text-cafe">Hecho con amor.</p>
        </div>
      </div>
    </Contenedor>
  );
}
