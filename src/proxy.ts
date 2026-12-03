import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  COOKIE_ACCESO,
  accesoConCookie,
  etapaEn,
} from "@/lib/acceso-anticipado";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const ahora = Date.now();

  if (etapaEn(ahora) === "abierta") {
    return pathname === "/lanzamiento"
      ? NextResponse.redirect(new URL("/", request.url))
      : NextResponse.next();
  }

  if (pathname === "/lanzamiento") return NextResponse.next();

  const cookie = request.cookies.get(COOKIE_ACCESO)?.value;
  if (await accesoConCookie(cookie, ahora)) return NextResponse.next();

  return NextResponse.rewrite(new URL("/lanzamiento" + search, request.url));
}

export const config = {
  matcher: [
    "/((?!_next/|favicon.svg|opengraph-image|robots.txt|sitemap.xml|decor/|mock/|logo-tonorosa.svg|.*\\.(?:png|jpg|jpeg|svg|webp|ico|mp4)$).*)",
  ],
};
