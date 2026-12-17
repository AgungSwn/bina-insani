import Link from "next/link";
import { q } from "@/lib/db";
import { Cari } from "@/components/Daftar";
import { mask, umur } from "@/lib/util";

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const rows = await q(`SELECT p.*, r.nama AS rombel FROM peserta_didik p
    LEFT JOIN anggota_rombel a ON a.pd_id=p.id AND a.rombel_id IN (SELECT r2.id FROM rombel r2 JOIN semester s ON s.id=r2.semester_id AND s.aktif)
    LEFT JOIN rombel r ON r.id=a.rombel_id
    WHERE p.aktif AND ($1::text IS NULL OR p.nama ILIKE '%'||$1||'%' OR p.nisn LIKE $1||'%') AND ($2::text IS NULL OR r.nama=$2)
    ORDER BY r.tingkat NULLS FIRST, p.nama`, [sp?.q || null, sp?.kelas || null]);
  const kelas = await q("SELECT r.nama FROM rombel r JOIN semester s ON s.id=r.semester_id AND s.aktif ORDER BY tingkat, nama");
  return (
    <>
      <h1>Peserta Didik</h1>
      <p className="muted small" style={{ marginTop: -4 }}>{rows.length} siswa aktif ditampilkan. NIK disamarkan (UU PDP).</p>
      {sp?.ok && <div className="flash">Tersimpan.</div>}
      <Cari q={sp?.q} placeholder="Cari nama atau NISN…" tambah="/siswa/baru" />
      <div className="switch" style={{ marginBottom: 14, display: "inline-flex" }}>
        <Link href="/siswa" className={!sp?.kelas ? "on" : ""}>Semua</Link>
        {kelas.map((k) => <Link key={k.nama} href={`/siswa?kelas=${encodeURIComponent(k.nama)}`} className={sp?.kelas === k.nama ? "on" : ""}>{k.nama}</Link>)}
      </div>
      <div className="table-wrap hide-m">
        <table>
          <thead><tr><th>Nama</th><th>Rombel</th><th>NISN</th><th>NIK</th><th>L/P</th><th>Umur</th><th>Ibu kandung</th><th>KIP</th><th></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}>
              <td><b>{r.nama}</b></td>
              <td>{r.rombel || <span className="badge err">Belum</span>}</td>
              <td>{r.nisn || <span className="badge warn">Kosong</span>}</td>
              <td className="small">{/^\d{16}$/.test(r.nik || "") ? mask(r.nik) : <span className="badge err">Tidak valid</span>}</td>
              <td>{r.jk}</td><td>{umur(r.tgl_lahir) ?? "—"}</td>
              <td>{r.nama_ibu || <span className="badge err">Kosong</span>}</td>
              <td>{r.penerima_kip ? <span className="badge biru">KIP</span> : ""}</td>
              <td><Link href={`/siswa/${r.id}`} className="btn kecil sek">Ubah</Link></td>
            </tr>))}
          </tbody>
        </table>
      </div>
      <div className="list-m">{rows.map((r) => (
        <Link key={r.id} href={`/siswa/${r.id}`} className="mitem">
          <div><b>{r.nama}</b><span className="muted small">{r.rombel || "Belum ada rombel"} · NISN {r.nisn || "—"}</span></div>
          <div>{/^\d{16}$/.test(r.nik || "") && r.nama_ibu ? <span className="badge ok">OK</span> : <span className="badge err">Cek</span>}</div>
        </Link>))}
      </div>
    </>
  );
}
