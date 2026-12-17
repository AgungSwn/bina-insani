import { NextResponse } from "next/server";
import { COOKIE, validToken } from "@/lib/auth";

export async function proxy(req) {
  const ok = await validToken(req.cookies.get(COOKIE)?.value);
  if (!ok) {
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
