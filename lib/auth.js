export const COOKIE = "bi_sesi";

export async function tokenFor(password) {
  const data = new TextEncoder().encode(`${password}::${process.env.SESSION_SECRET || "bina-insani"}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

export async function validToken(token) {
  if (!token || !process.env.APP_PASSWORD) return false;
  return token === (await tokenFor(process.env.APP_PASSWORD));
}
