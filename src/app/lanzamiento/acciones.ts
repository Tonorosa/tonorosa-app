"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  COOKIE_ACCESO,
  etapaEn,
  tokenParaClave,
} from "@/lib/acceso-anticipado";
import type { EstadoClave } from "@/lib/acceso-anticipado";

export async function entrarConClave(
  _estado: EstadoClave,
  formData: FormData,
): Promise<EstadoClave> {
  const valor = formData.get("clave");
  const clave = typeof valor === "string" ? valor : "";
  const ahora = Date.now();
  const token = await tokenParaClave(clave, ahora);

  if (!token) {
    return {
      error:
        etapaEn(ahora) === "antes"
          ? "El acceso anticipado todavía no ha comenzado."
          : "Esa clave no es correcta. Revísala e inténtalo de nuevo.",
    };
  }

  (await cookies()).set(COOKIE_ACCESO, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  const cabeceras = await headers();
  let destino = "/";
  const referer = cabeceras.get("referer");
  if (referer) {
    try {
      const url = new URL(referer);
      if (
        url.host === cabeceras.get("host") &&
        !url.pathname.startsWith("/lanzamiento") &&
        url.pathname.startsWith("/") &&
        !url.pathname.startsWith("//") &&
        !url.pathname.includes("\\")
      ) {
        destino = url.pathname + url.search;
      }
    } catch {}
  }
  redirect(destino);
}
