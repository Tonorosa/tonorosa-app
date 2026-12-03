"use client";

import { useActionState } from "react";
import { entrarConClave } from "@/app/lanzamiento/acciones";
import { Entrada, Etiqueta } from "@/components/ui/Campo";
import { estilosBoton } from "@/components/ui/estilosBoton";

export function FormularioClave() {
  const [estado, accion, pendiente] = useActionState(entrarConClave, { error: null });
  return (
    <form action={accion}>
      <h2 className="mb-4 font-display text-xl text-cafe">¿Tienes acceso anticipado?</h2>
      <Etiqueta htmlFor="clave">Clave de acceso</Etiqueta>
      <Entrada
        id="clave"
        name="clave"
        type="text"
        required
        autoComplete="off"
        autoCapitalize="none"
        spellCheck={false}
      />
      <button type="submit" disabled={pendiente} className={estilosBoton("primario", "normal", "w-full mt-4")}>
        {pendiente ? "Entrando…" : "Entrar"}
      </button>
      {estado.error && (
        <p role="alert" className="mt-3 text-sm text-error">
          {estado.error}
        </p>
      )}
    </form>
  );
}
