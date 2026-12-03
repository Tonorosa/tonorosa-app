import Image from "next/image";

type LogoProps = {
  alto?: number;
  className?: string;
  prioridad?: boolean;
  variante?: "normal" | "frase";
};

export function Logo({
  alto = 64,
  className,
  prioridad = false,
  variante = "normal",
}: LogoProps) {
  const frase = variante === "frase";
  const ancho = Math.round(
    frase ? (alto * 94.5) / 104.25 : (alto * 185.25) / 171,
  );
  return (
    <Image
      src={frase ? "/logo-tonorosa-frase.svg" : "/logo-tonorosa.svg"}
      alt="Tonorosa by Leyar"
      width={ancho}
      height={alto}
      priority={prioridad}
      className={className}
      style={{ height: alto, width: "auto" }}
    />
  );
}
