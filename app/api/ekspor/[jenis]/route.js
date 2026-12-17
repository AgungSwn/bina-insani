import { q } from "@/lib/db";
import { jalankanValidasi } from "@/lib/validasi";
import { cookies } from "next/headers";
import { COOKIE, validToken } from "@/lib/auth";

const SQL = {
  ptk: "SELECT nama, nik, nuptk, nip, jk, tempat_lahir, tgl_lahir, jenis_ptk, status_kepegawaian, sk_pengangkatan, tmt, pendidikan, jurusan, sertifikasi, hp, email FROM ptk WHERE aktif ORDER BY nama",
  siswa: `SELECT p.nama, p.nisn, p.nik, p.no_kk, p.nipd, p.jk, p.tempat_lahir, p.tgl_lahir, p.agama, p.alamat, r.nama AS rombel, p.nama_ayah, p.nik_ayah, p.status_ayah, p.pekerjaan_ayah, p.nama_ibu, p.nik_ibu, p.status_ibu, p.pekerjaan_ibu, p.nama_wali, p.hp_ortu, p.penerima_kip, p.no_kip, p.status_dtsen, p.jenis_pendaftaran, p.tgl_masuk
    FROM peserta_didik p LEFT JOIN anggota_rombel a ON a.pd_id=p.id LEFT JOIN rombel r ON r.id=a.rombel_id LEFT JOIN semester s ON s.id=r.semester_id WHERE p.aktif AND (s.aktif OR s.id IS NULL) ORDER BY r.tingkat, p.nama`,
  rombel: `SELECT r.nama AS rombel, r.tingkat, w.nama AS wali_kelas, r.ruang, p.nama AS siswa, p.nisn FROM rombel r JOIN semester s ON s.id=r.semester_id AND s.aktif LEFT JOIN ptk w ON w.id=r.wali_kelas_id LEFT JOIN anggota_rombel a ON a.rombel_id=r.id LEFT JOIN peserta_didik p ON p.id=a.pd_id ORDER BY r.tingkat, p.nama`,
  pembelajaran: `SELECT r.nama AS rombel, b.mapel, g.nama AS guru, g.nuptk, b.jam_per_minggu FROM pembelajaran b JOIN rombel r ON r.id=b.rombel_id JOIN semester s ON s.id=r.semester_id AND s.aktif LEFT JOIN ptk g ON g.id=b.ptk_id ORDER BY r.tingkat, b.id`,
  sarpras: "SELECT kategori, nama, kepemilikan, panjang, lebar, luas, jumlah, kondisi, keterangan FROM sarpras ORDER BY kategori, nama",
};

const cell = (v) => { if (v === null || v === undefined) return ""; if (v instanceof Date) v = v.toISOString().slice(0, 10); const s = String(v); return /[";\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : (/^\d{10,}$/.test(s) ? `="${s}"` : s); };

export async function GET(_req, { params }) {
  if (!(await validToken((await cookies()).get(COOKIE)?.value))) return new Response("Tidak diizinkan", { status: 401 });
  const { jenis } = await params;
  let rows;
  if (jenis === "validasi") rows = (await jalankanValidasi()).isu.map(({ menu, level, nama, pesan }) => ({ menu, level, nama, pesan }));
  else if (SQL[jenis]) rows = await q(SQL[jenis]);
  else return new Response("Tidak ditemukan", { status: 404 });
  const head = rows[0] ? Object.keys(rows[0]) : ["kosong"];
  const csv = "﻿" + [head.join(";"), ...rows.map((r) => head.map((h) => cell(r[h])).join(";"))].join("\r\n");
  await q("INSERT INTO audit_log (aksi, tabel, ringkas) VALUES ('ekspor', $1, $2)", [jenis, `${rows.length} baris`]);
  return new Response(csv, { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="bina-insani-${jenis}-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
