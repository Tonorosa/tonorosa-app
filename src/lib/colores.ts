const COLORES: Record<string, string> = {
  camel: "#C8A27A",
  oliva: "#A3A15A",
  rosado: "#F2C6CF",
  rosa: "#F2C6CF",
  beige: "#F1E6D3",
  amarillo: "#F3E08C",
  "palo de rosa": "#DDB0A8",
  terracota: "#C0704F",
  "amarillo trigo": "#EAD39A",
  blanco: "#FFFFFF",
  negro: "#2B2B2B",
  verde: "#B5C99A",
  "camel beige": "#D9BC97",
};

const CLAROS = ["blanco", "beige", "amarillo trigo"];

function normalizar(nombre: string): string {
  return nombre
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "");
}

export function hexDeColor(nombre: string): string | null {
  return COLORES[normalizar(nombre)] ?? null;
}

function luminancia(hex: string): number {
  const canales = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * canales[0] + 0.7152 * canales[1] + 0.0722 * canales[2];
}

export function esColorClaro(nombre: string): boolean {
  const hex = hexDeColor(nombre);
  if (!hex) return true;
  if (CLAROS.includes(normalizar(nombre))) return true;
  return luminancia(hex) > 0.8;
}
