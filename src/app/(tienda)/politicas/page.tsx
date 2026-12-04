import type { Metadata } from "next";
import { Contenedor } from "@/components/ui/Contenedor";
import { obtenerConfiguracion } from "@/lib/datos/tienda";

export const metadata: Metadata = {
  title: "Políticas de envíos, cambios y garantías",
  description:
    "Conoce las políticas de envíos, cambios, garantía, retracto y devoluciones de Tonorosa by Leyar.",
  alternates: { canonical: "/politicas" },
};

const INDICE = [
  { id: "envios", etiqueta: "Envíos" },
  { id: "cambios", etiqueta: "Cambios" },
  { id: "garantia", etiqueta: "Garantía" },
  { id: "retracto", etiqueta: "Retracto y devoluciones" },
  { id: "atencion", etiqueta: "Canales de atención" },
];

const CLASE_SECCION = "scroll-mt-28 border-t border-borde pt-8 lg:scroll-mt-40";
const CLASE_H2 = "font-display text-2xl leading-tight text-cafe md:text-3xl";
const CLASE_H3 = "mt-6 font-label font-semibold text-lg text-cafe";
const CLASE_P = "mt-3 text-base leading-relaxed text-cafe";
const CLASE_UL = "mt-3 list-disc space-y-1.5 pl-6 text-base leading-relaxed text-cafe marker:text-rosa-deco";
const CLASE_ENLACE = "font-semibold text-rosa-accion underline underline-offset-4 hover:text-rosa-hover";

function formatearTelefono(numero: string) {
  const m = numero.match(/^57(\d{3})(\d{3})(\d{4})$/);
  return m ? `+57 ${m[1]} ${m[2]} ${m[3]}` : `+${numero}`;
}

export default async function PaginaPoliticas() {
  const { whatsapp } = await obtenerConfiguracion();

  return (
    <Contenedor className="py-10 md:py-14">
      <div className="mx-auto max-w-3xl lg:grid lg:max-w-6xl lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:sticky lg:top-28 lg:block lg:self-start">
          <nav aria-label="Contenido de la página">
            <p className="text-xs font-label font-semibold uppercase tracking-widest text-tenue">En esta página</p>
            <ul className="mt-3 flex flex-col border-l-2 border-borde">
              {INDICE.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="flex min-h-10 items-center rounded-md px-3 text-sm font-semibold text-cafe hover:bg-rosa-suave hover:text-rosa-accion">
                    {item.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
        <div className="max-w-3xl">
          <h1 className="font-display text-3xl leading-tight text-cafe md:text-4xl">
            Políticas de envíos, cambios y garantías
          </h1>
          <p className="mt-4 text-base leading-relaxed text-cafe">
            En TonoRosa queremos que cada experiencia de compra sea especial, desde el momento en que eliges una prenda hasta que llega a tus manos. Por eso, hemos establecido las siguientes políticas para brindarte una experiencia clara, segura y satisfactoria.
          </p>

          <nav aria-label="Contenido" className="mt-6 rounded-lg bg-rosa-suave p-4 lg:hidden">
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:flex sm:flex-wrap sm:justify-evenly sm:gap-x-2">
              {INDICE.map((item, i) => (
                <li key={item.id} className={i === INDICE.length - 1 ? "col-span-2 sm:col-span-1" : undefined}>
                  <a href={`#${item.id}`} className="flex min-h-11 items-center justify-center text-center text-sm font-semibold sm:whitespace-nowrap text-cafe hover:text-rosa-accion md:min-h-8">
                    {item.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <section id="envios" className={`${CLASE_SECCION} mt-10`}>
            <h2 className={CLASE_H2}>Políticas de envíos</h2>
            <h3 className={CLASE_H3}>Cobertura</h3>
            <p className={CLASE_P}>
              Realizamos envíos a nivel nacional, a través de empresas transportadoras que cuenten con cobertura en el destino solicitado. La disponibilidad del servicio dependerá de las zonas y condiciones de cobertura de cada transportadora.
            </p>
            <h3 className={CLASE_H3}>Costos de envío</h3>
            <ul className={CLASE_UL}>
              <li>Las compras inferiores a $200.000 COP tendrán un costo de envío, que será informado antes de finalizar la compra.</li>
              <li>Las compras iguales o superiores a $200.000 COP contarán con envío gratis.</li>
            </ul>
            <h3 className={CLASE_H3}>Preparación y despacho</h3>
            <p className={CLASE_P}>
              Una vez confirmado el pago, nuestro equipo preparará tu pedido y realizará el despacho en un plazo aproximado de 1 a 2 días hábiles.
            </p>
            <p className={CLASE_P}>
              En temporadas de alta demanda, promociones o lanzamientos, este tiempo podría presentar variaciones, las cuales serán informadas oportunamente.
            </p>
            <h3 className={CLASE_H3}>Tiempos de entrega</h3>
            <p className={CLASE_P}>
              El tiempo de transporte es de aproximadamente 3 días hábiles después del despacho. Este plazo puede variar dependiendo de la ciudad, municipio, cobertura y operación de la empresa transportadora.
            </p>
            <p className={CLASE_P}>Los tiempos de entrega son estimados y no dependen exclusivamente de TonoRosa.</p>
            <h3 className={CLASE_H3}>Seguimiento del pedido</h3>
            <p className={CLASE_P}>
              Una vez despachado tu pedido, recibirás la información de la guía de transporte para que puedas consultar el estado de tu envío.
            </p>
            <h3 className={CLASE_H3}>Entrega del pedido</h3>
            <p className={CLASE_P}>
              Es responsabilidad del cliente proporcionar correctamente los datos de entrega: nombre, dirección, ciudad, municipio y número de contacto.
            </p>
            <p className={CLASE_P}>
              Si el pedido no puede ser entregado por ausencia del destinatario, dirección incorrecta o información incompleta, los costos adicionales de un nuevo envío serán asumidos por el cliente.
            </p>
            <p className={CLASE_P}>
              Si tu pedido presenta alguna novedad durante el transporte, podrás comunicarte con nosotros a través de WhatsApp para recibir acompañamiento.
            </p>
          </section>

          <section id="cambios" className={`${CLASE_SECCION} mt-10`}>
            <h2 className={CLASE_H2}>Políticas de cambios</h2>
            <p className={CLASE_P}>
              En TonoRosa queremos que cada prenda acompañe a tu niña de manera cómoda y especial. Por eso, ofrecemos la posibilidad de realizar cambios por talla o preferencia, bajo las siguientes condiciones:
            </p>
            <h3 className={CLASE_H3}>Plazo para solicitar un cambio</h3>
            <p className={CLASE_P}>
              Dispones de 15 días calendario a partir de la recepción del pedido para solicitar un cambio.
            </p>
            <h3 className={CLASE_H3}>Condiciones para realizar un cambio</h3>
            <ul className={CLASE_UL}>
              <li>La prenda debe encontrarse sin uso, sin lavar y en perfecto estado.</li>
              <li>Debe conservar sus etiquetas originales y empaque.</li>
              <li>No debe presentar manchas, daños, modificaciones ni señales de uso.</li>
              <li>Debe encontrarse en las mismas condiciones en las que fue recibida.</li>
            </ul>
            <h3 className={CLASE_H3}>Procedimiento</h3>
            <p className={CLASE_P}>
              Para solicitar un cambio, debes comunicarte con nuestra línea de atención por WhatsApp, indicando tu nombre, número de pedido y la prenda que deseas cambiar.
            </p>
            <p className={CLASE_P}>Nuestro equipo te orientará sobre el procedimiento y la disponibilidad de las prendas.</p>
            <h3 className={CLASE_H3}>Disponibilidad</h3>
            <p className={CLASE_P}>
              Los cambios están sujetos a la disponibilidad de inventario. Si la talla o referencia solicitada no se encuentra disponible, podrás elegir otra prenda de igual o mayor valor.
            </p>
            <h3 className={CLASE_H3}>Diferencias de valor</h3>
            <ul className={CLASE_UL}>
              <li>Si la nueva prenda tiene un valor superior, el cliente deberá asumir la diferencia.</li>
              <li>Si la nueva prenda tiene un valor inferior, la diferencia quedará como saldo a favor para una próxima compra.</li>
            </ul>
            <p className={CLASE_P}>El saldo a favor no será reembolsable en dinero.</p>
            <h3 className={CLASE_H3}>Costos de envío</h3>
            <p className={CLASE_P}>
              Los gastos de transporte correspondientes a los cambios por talla o preferencia serán asumidos por el cliente, incluyendo el envío de la prenda hacia TonoRosa y el despacho de la nueva prenda.
            </p>
            <h3 className={CLASE_H3}>Consideraciones adicionales</h3>
            <p className={CLASE_P}>
              Cada prenda podrá tener un cambio comercial, sujeto al cumplimiento de estas condiciones.
            </p>
            <p className={CLASE_P}>
              Estas condiciones no limitan los derechos legales del consumidor relacionados con el retracto o la garantía.
            </p>
          </section>

          <section id="garantia" className={`${CLASE_SECCION} mt-10`}>
            <h2 className={CLASE_H2}>Políticas de garantía</h2>
            <p className={CLASE_P}>
              En TonoRosa cuidamos cada detalle de nuestras prendas y trabajamos para ofrecer productos de calidad. Por eso, todas nuestras prendas cuentan con una garantía de 12 meses, contados a partir de la fecha de entrega.
            </p>
            <p className={CLASE_P}>
              La garantía cubre defectos de fabricación y problemas de calidad que no sean consecuencia del uso inadecuado de la prenda.
            </p>
            <h3 className={CLASE_H3}>¿Qué cubre nuestra garantía?</h3>
            <ul className={CLASE_UL}>
              <li>Defectos de confección.</li>
              <li>Fallas en costuras o uniones atribuibles a la fabricación.</li>
              <li>Defectos en cierres, botones o elementos de terminación.</li>
              <li>Otros defectos de fabricación que afecten la calidad o funcionalidad de la prenda.</li>
            </ul>
            <h3 className={CLASE_H3}>¿Qué situaciones no están cubiertas?</h3>
            <p className={CLASE_P}>La garantía no cubre daños ocasionados por:</p>
            <ul className={CLASE_UL}>
              <li>Uso inadecuado de la prenda.</li>
              <li>Lavado o secado contrario a las instrucciones de cuidado.</li>
              <li>Desgaste natural derivado del uso.</li>
              <li>Accidentes, enganches, rasgaduras o daños ocasionados por factores externos.</li>
              <li>Modificaciones o intervenciones realizadas por terceros.</li>
            </ul>
            <p className={CLASE_P}>
              La evaluación de cada caso tendrá en cuenta el origen del daño y las condiciones de uso y cuidado de la prenda.
            </p>
            <h3 className={CLASE_H3}>¿Cómo solicitar una garantía?</h3>
            <p className={CLASE_P}>
              Para iniciar una solicitud, debes comunicarte con nuestra línea de WhatsApp y proporcionar:
            </p>
            <ul className={CLASE_UL}>
              <li>Nombre de la persona que realizó la compra.</li>
              <li>Número de pedido o comprobante de compra.</li>
              <li>Descripción del inconveniente.</li>
              <li>Fotografías o videos que permitan identificar el defecto.</li>
            </ul>
            <p className={CLASE_P}>
              Nuestro equipo revisará la solicitud y te indicará los pasos para continuar con el proceso.
            </p>
            <h3 className={CLASE_H3}>Solución de la garantía</h3>
            <p className={CLASE_P}>
              Una vez evaluado el caso y comprobada la existencia de un defecto cubierto, TonoRosa gestionará la solución correspondiente de acuerdo con la naturaleza del problema y la normativa vigente.
            </p>
            <p className={CLASE_P}>
              Esta podrá incluir la reparación de la prenda o su reposición. Cuando corresponda legalmente, también procederán las demás alternativas previstas en el Estatuto del Consumidor.
            </p>
            <h3 className={CLASE_H3}>Costos de transporte</h3>
            <p className={CLASE_P}>
              Cuando se trate de una reclamación de garantía procedente, TonoRosa asumirá los costos de transporte necesarios para hacer efectiva la garantía.
            </p>
          </section>

          <section id="retracto" className={`${CLASE_SECCION} mt-10`}>
            <h2 className={CLASE_H2}>Derecho de retracto y devoluciones</h2>
            <p className={CLASE_P}>
              De acuerdo con la legislación colombiana, las compras realizadas a través de nuestra tienda virtual o canales de venta a distancia cuentan con el derecho de retracto cuando resulte aplicable.
            </p>
            <p className={CLASE_P}>
              El consumidor podrá ejercerlo dentro de los cinco (5) días hábiles siguientes a la entrega del producto, siempre que se cumplan las condiciones legales y que no se encuentre dentro de las excepciones establecidas por la ley.
            </p>
            <p className={CLASE_P}>
              Para solicitarlo, deberá comunicarse con nuestra línea de WhatsApp e informar su intención de ejercer el derecho de retracto.
            </p>
            <p className={CLASE_P}>
              El producto deberá devolverse en las mismas condiciones en que fue recibido, y los costos de transporte de la devolución serán asumidos por el consumidor.
            </p>
            <p className={CLASE_P}>
              Cuando proceda el retracto, TonoRosa realizará la devolución del dinero dentro de los plazos establecidos por la legislación colombiana.
            </p>
            <p className={CLASE_P}>
              Las solicitudes relacionadas con productos defectuosos se atenderán mediante el procedimiento de garantía, sin perjuicio de los demás derechos legales del consumidor.
            </p>
          </section>

          <section id="atencion" className={`${CLASE_SECCION} mt-10`}>
            <h2 className={CLASE_H2}>Canales de atención</h2>
            <p className={CLASE_P}>
              Para consultas, solicitudes de cambios, garantías o novedades con tus pedidos, puedes comunicarte con nosotros:
            </p>
            <ul className={CLASE_UL}>
              <li>
                WhatsApp:{" "}
                <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className={CLASE_ENLACE}>
                  {formatearTelefono(whatsapp)}
                </a>
              </li>
              <li>
                Correo electrónico:{" "}
                <a href="mailto:tonorosabyleyar@gmail.com" className={CLASE_ENLACE}>
                  tonorosabyleyar@gmail.com
                </a>
              </li>
              <li>Horario de atención: lunes a sábado, de 9:00 a. m. a 5:00 p. m.</li>
            </ul>
            <p className="mt-8 text-center font-display text-lg text-cafe">
              En TonoRosa estaremos felices de acompañarte y ayudarte en cada parte de tu experiencia de compra.
            </p>
          </section>
        </div>
      </div>
    </Contenedor>
  );
}
