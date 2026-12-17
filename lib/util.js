export const mask = (v) => (v ? String(v).slice(0, 4) + "••••••" + String(v).slice(-2) : "—");
export const tgl = (d) => (d ? new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "—");
export function umur(d) { if (!d) return null; const t = new Date(d); const n = new Date(); let u = n.getFullYear() - t.getFullYear(); if (n < new Date(n.getFullYear(), t.getMonth(), t.getDate())) u--; return u; }
