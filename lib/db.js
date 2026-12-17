import { neon } from "@neondatabase/serverless";

let _sql;
export function db() {
  if (!_sql) _sql = neon(process.env.DATABASE_URL);
  return _sql;
}

export async function q(text, params = []) {
  return db().query(text, params);
}

export async function log(aksi, tabel, refId, ringkas) {
  await q("INSERT INTO audit_log (aksi, tabel, ref_id, ringkas) VALUES ($1,$2,$3,$4)", [aksi, tabel, refId ?? null, ringkas ?? null]);
}
