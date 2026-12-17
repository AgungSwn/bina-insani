import { NextResponse } from "next/server";
import { COOKIE, validToken } from "@/lib/auth";

export async function proxy(req) {
  const ok = await validToken(req.cookies.get(COOKIE)?.value);
  if (!ok) {
    // Halaman depan tampil langsung (tanpa pengalihan) supaya WhatsApp & media sosial
    // bisa membaca judul dan gambar pratinjau dari link utama.
    if (req.nextUrl.pathname === "/") {
      const login = req.nextUrl.clone();
      login.pathname = "/login";
      login.search = "";
      return NextResponse.rewrite(login);
    }
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.search = "";
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!login|_next|logo.png|gedung.svg|favicon.ico|icon.png|apple-icon.png|opengraph-image|manifest.webmanifest).*)"],
};
