"use client";

import { useEffect, useState } from "react";
import { Decor } from "@/components/decor/Decor";
import { FormularioClave } from "@/components/lanzamiento/FormularioClave";
import { Logo } from "@/components/ui/Logo";
import { estilosBoton } from "@/components/ui/estilosBoton";

type Props = { desde: string | null; lanzamiento: string | null; equipo: boolean };

const formato = new Intl.DateTimeFormat("es-CO", {
  timeZone: "America/Bogota",
  weekday: "long",
  day: "numeric",
  month: "long",
  hour: "numeric",
  minute: "2-digit",
});

const fecha = (iso: string) => formato.format(new Date(iso));

const plural = (n: number, uno: string, varios: string) => `${n} ${n === 1 ? uno : varios}`;

const dos =(n: number) => String(n).padStart(2, "0");

export function PanelLanzamiento({ desde, lanzamiento, equipo }: Props) {
  const [ahora, setAhora] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setAhora(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const tLanzamiento = lanzamiento ? new Date(lanzamiento).getTime() : null;
  const tDesde = desde ? new Date(desde).getTime() : null;

  let etapa: "antes" | "anticipado" | "abierta" = "antes";
  if (ahora !== null) {
    if (tLanzamiento === null || ahora >= tLanzamiento) etapa = "abierta";
    else if (tDesde !== null && ahora >= tDesde) etapa = "anticipado";
  }

  const falta = ahora !== null && tLanzamiento !== null ? Math.max(0, tLanzamiento - ahora) : null;
  const seg = falta === null ? null : Math.floor(falta / 1000);
  const dias = seg === null ? null : Math.floor(seg / 86400);
  const horas = seg === null ? null : Math.floor((seg % 86400) / 3600);
  const minutos = seg === null ? null : Math.floor((seg % 3600) / 60);
  const segundos = seg === null ? null : seg % 60;

  const casillas = [
    ["Días", dias],
    ["Horas", horas],
    ["Minutos", minutos],
    ["Segundos", segundos],
  ] as const;

  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-canvas px-4 py-12">
      <Decor variant="rama-esquina-izq" className="absolute left-0 top-0 z-0 w-32 sm:w-48 lg:w-72" />
      <Decor variant="rama-esquina-der" className="absolute right-0 top-0 z-0 w-32 sm:w-48 lg:w-72" />
      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <div className="h-[132px] lg:hidden">
          <Logo alto={132} prioridad />
        </div>
        <div className="hidden lg:block">
          <Logo alto={180} prioridad />
        </div>
        <p className="mt-5 font-script text-[40px] text-rosa-accion lg:text-[56px]">
          Un jardín de emociones
        </p>
        <h1 className="mt-2 font-display text-2xl uppercase tracking-[0.2em] text-taupe lg:text-3xl">
          Colección Ensueño
        </h1>
        <Decor variant="separador-flores" className="mt-3 w-48" />
        {lanzamiento && (
          <div>
            <p className="mt-5 font-label text-xs font-bold uppercase tracking-[0.2em] text-rosa-accion">Lanzamiento</p>
            <p className="mt-1 font-display text-xl text-cafe lg:text-2xl">
              {fecha(lanzamiento).replace(/^./, (c) => c.toUpperCase())}
            </p>
          </div>
        )}
        {etapa !== "abierta" && (
          <>
            <div className="mt-6 grid w-full grid-cols-4 gap-2 sm:gap-4" aria-hidden="true">
              {casillas.map(([etiqueta, valor]) => (
                <div key={etiqueta} className="rounded-lg border border-borde bg-surface py-3 sm:py-4">
                  <div className="font-display text-3xl tabular-nums text-cafe sm:text-5xl">
                    {valor === null ? "--" : dos(valor)}
                  </div>
                  <div className="font-label text-[11px] uppercase tracking-widest text-tenue sm:text-xs">{etiqueta}</div>
                </div>
              ))}
            </div>
            {dias !== null && (
              <p className="sr-only">
                {dias === 1 ? "Falta" : "Faltan"} {plural(dias, "día", "días")}, {plural(horas ?? 0, "hora", "horas")} y{" "}
                {plural(minutos ?? 0, "minuto", "minutos")}
              </p>
            )}
          </>
        )}
        <div className="mt-8 w-full rounded-2xl border border-borde bg-surface p-6 text-left shadow-sm">
          {etapa === "abierta" ? (
            <div className="text-center">
              <h2 className="font-display text-xl text-cafe">¡Ya abrimos!</h2>
              <button
                type="button"
                onClick={() => window.location.assign("/")}
                className={estilosBoton("primario", "normal", "mt-4 w-full")}
              >
                Ver la colección
              </button>
            </div>
          ) : etapa === "anticipado" || equipo ? (
            <FormularioClave />
          ) : (
            <>
              <h2 className="font-display text-xl text-cafe">Acceso anticipado</h2>
              <p className="mt-2 text-cafe">
                El acceso anticipado se abre el {desde ? fecha(desde) : "viernes"}
              </p>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
