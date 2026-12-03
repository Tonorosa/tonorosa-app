import type { Metadata, Viewport } from "next";
import { Montserrat, Playfair_Display, Poppins, Sacramento } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  display: "swap",
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin", "latin-ext"],
  variable: "--font-montserrat",
  display: "swap",
});

const sacramento = Sacramento({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-sacramento",
  display: "swap",
});

const descripcion =
  "Ropa infantil con ternura y estilo: vestidos, conjuntos y más para las más pequeñas. Envíos a toda Colombia, atención por WhatsApp.";

export const metadata: Metadata = {
  title: {
    default: "Tonorosa by Leyar",
    template: "%s | Tonorosa by Leyar",
  },
  description: descripcion,
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "Tonorosa by Leyar",
    title: "Tonorosa by Leyar",
    description: descripcion,
  },
  twitter: { card: "summary_large_image" },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/icono-tonorosa.png", type: "image/png", sizes: "512x512" },
    ],
    apple: "/icono-tonorosa.png",
  },
};

export const viewport: Viewport = { themeColor: "#fdf9f4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es-CO"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${poppins.variable} ${montserrat.variable} ${sacramento.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-canvas font-body text-cafe">{children}</body>
    </html>
  );
}
