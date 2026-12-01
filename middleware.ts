import { NextResponse, type NextRequest } from "next/server";
import { COUNTRY_COOKIE } from "@/lib/data";

// Transmet au navigateur le pays du visiteur, tel que l'hébergeur le voit (Vercel ou Cloudflare).
// La page s'en sert pour envoyer vers Swinmo ou Chariow. En local, aucun en-tête : le fuseau horaire prend le relais.
export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const cc = (req.headers.get("x-vercel-ip-country") || req.headers.get("cf-ipcountry") || "").toUpperCase();
  if (/^[A-Z]{2}$/.test(cc) && cc !== "XX") {
    res.cookies.set(COUNTRY_COOKIE, cc, { path: "/", maxAge: 86400, sameSite: "lax" });
  }
  return res;
}

export const config = { matcher: "/" };
