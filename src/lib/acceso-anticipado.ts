export type Etapa = "antes" | "anticipado" | "abierta";
export type EstadoClave = { error: string | null };

export const COOKIE_ACCESO = "acceso_anticipado";

function fechaValida(valor: string | undefined): string | null {
  return valor && !Number.isNaN(Date.parse(valor)) ? valor : null;
}

export function fechasLanzamiento(): {
  desde: string | null;
  lanzamiento: string | null;
} {
  return {
    desde: fechaValida(process.env.ACCESO_ANTICIPADO_DESDE),
    lanzamiento: fechaValida(process.env.LANZAMIENTO),
  };
}

export function etapaEn(ahora: number): Etapa {
  const { desde, lanzamiento } = fechasLanzamiento();
  if (!lanzamiento || ahora >= Date.parse(lanzamiento)) return "abierta";
  if (desde && ahora >= Date.parse(desde)) return "anticipado";
  return "antes";
}

async function generarToken(tipo: string, clave: string): Promise<string> {
  const datos = new TextEncoder().encode(`${tipo}:${clave}`);
  const hash = await crypto.subtle.digest("SHA-256", datos);
  return Array.from(new Uint8Array(hash), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

async function tokenDeEnv(
  tipo: string,
  clave: string | undefined,
): Promise<string | null> {
  return clave ? generarToken(tipo, clave) : null;
}

export async function accesoConCookie(
  valor: string | undefined,
  ahora: number,
): Promise<boolean> {
  if (!valor) return false;
  if (valor === (await tokenDeEnv("equipo", process.env.CLAVE_EQUIPO)))
    return true;
  return (
    etapaEn(ahora) === "anticipado" &&
    valor ===
      (await tokenDeEnv("anticipado", process.env.CLAVE_ACCESO_ANTICIPADO))
  );
}

function normalizar(texto: string) {
  return texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

export async function tokenParaClave(
  clave: string,
  ahora: number,
): Promise<string | null> {
  const limpia = normalizar(clave);
  if (!limpia) return null;
  const equipo = process.env.CLAVE_EQUIPO;
  if (equipo && limpia === normalizar(equipo))
    return generarToken("equipo", equipo);
  const anticipado = process.env.CLAVE_ACCESO_ANTICIPADO;
  if (
    etapaEn(ahora) === "anticipado" &&
    anticipado &&
    limpia === normalizar(anticipado)
  )
    return generarToken("anticipado", anticipado);
  return null;
}
