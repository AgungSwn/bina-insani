import Link from "next/link";
import { q } from "@/lib/db";
import { Cari } from "@/components/Daftar";
import { mask } from "@/lib/util";

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const rows = await q("SELECT * FROM ptk WHERE aktif AND ($1::text IS NULL OR nama ILIKE '%'||$1||'%') ORDER BY CASE jenis_ptk WHEN 'Kepala Sekolah' THEN 0 ELSE 1 END, nama", [sp?.q || null]);
  return (
    <>
      <h1>Guru & Tenaga Kependidikan</h1>
      <p className="muted small" style={{ marginTop: -4 }}>{rows.length} PTK aktif. NIK disamarkan di daftar (UU PDP).</p>
      {sp?.ok && <div className="flash">Tersimpan.</div>}
      <Cari q={sp?.q} placeholder="Cari nama guru…" tambah="/ptk/baru" />
      <div className="table-wrap hide-m">
        <table>
          <thead><tr><th>Nama</th><th>Jenis PTK</th><th>Status</th><th>NIK</th><th>NUPTK</th><th>Pendidikan</th><th></th></tr></thead>
          <tbody>{rows.map((r) => (
            <tr key={r.id}>
              <td><b>{r.nama}</b><div className="muted small">{r.jk === "P" ? "Perempuan" : r.jk === "L" ? "Laki-laki" : "—"}</div></td>
              <td>{r.jenis_ptk || "—"}</td><td>{r.status_kepegawaian || "—"}</td>
              <td className="small">{mask(r.nik)}</td>
              <td>{r.nuptk ? <span className="badge ok">Ada</span> : <span className="badge warn">Belum</span>}</td>
              <td>{r.pendidikan} {r.jurusan}</td>
              <td><Link href={`/ptk/${r.id}`} className="btn kecil sek">Ubah</Link></td>
            </tr>))}
          </tbody>
        </table>
      </div>
      <div className="list-m">{rows.map((r) => (
        <Link key={r.id} href={`/ptk/${r.id}`} className="mitem">
          <div><b>{r.nama}</b><span className="muted small">{r.jenis_ptk} · {r.status_kepegawaian}</span></div>
          <div>{r.nuptk ? <span className="badge ok">NUPTK</span> : <span className="badge warn">No NUPTK</span>}</div>
        </Link>))}
      </div>
    </>
  );
}
