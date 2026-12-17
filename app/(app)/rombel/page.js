import { q } from "@/lib/db";
import { tambahRombel, ubahRombel, tambahMapel, hapusMapel } from "@/app/actions";

const MAPEL = ["Pendidikan Agama Islam dan Budi Pekerti", "Pendidikan Pancasila", "Bahasa Indonesia", "Matematika", "Ilmu Pengetahuan Alam dan Sosial (IPAS)", "Pendidikan Jasmani, Olahraga, dan Kesehatan", "Seni Rupa", "Seni Musik", "Bahasa Inggris", "Bahasa Jawa (Mulok)"];

export default async function Page() {
  const rombel = await q(`SELECT r.*, p.nama AS wali, (SELECT count(*) FROM anggota_rombel a WHERE a.rombel_id=r.id)::int AS n,
      (SELECT count(*) FROM anggota_rombel a JOIN peserta_didik d ON d.id=a.pd_id WHERE a.rombel_id=r.id AND d.jk='L')::int AS l
    FROM rombel r JOIN semester s ON s.id=r.semester_id AND s.aktif LEFT JOIN ptk p ON p.id=r.wali_kelas_id ORDER BY tingkat, r.nama`);
  const pemb = await q("SELECT b.*, p.nama AS guru FROM pembelajaran b LEFT JOIN ptk p ON p.id=b.ptk_id ORDER BY b.id");
  const guru = await q("SELECT id, nama FROM ptk WHERE aktif AND (jenis_ptk ILIKE '%guru%' OR jenis_ptk='Kepala Sekolah') ORDER BY nama");
  return (
    <>
      <h1>Rombel & Pembelajaran</h1>
      <p className="muted small" style={{ marginTop: -4 }}>Kurikulum Merdeka. Satu rombel per kelas untuk semester aktif; anggota diatur dari halaman siswa.</p>
      <div className="grid g2">
        {rombel.map((r) => {
          const mp = pemb.filter((b) => b.rombel_id === r.id);
          const jam = mp.reduce((a, b) => a + (b.jam_per_minggu || 0), 0);
          return (
            <div className="card" key={r.id}>
              <div className="row between"><h2 style={{ margin: 0 }}>{r.nama}</h2><span className="badge">{r.n} siswa · {r.l} L / {r.n - r.l} P</span></div>
              <form action={ubahRombel} className="row" style={{ margin: "12px 0" }}>
                <input type="hidden" name="id" value={r.id} />
                <select name="wali" defaultValue={r.wali_kelas_id ?? ""} style={{ flex: 2, minWidth: 180 }}>
                  <option value="">— wali kelas —</option>{guru.map((g) => <option key={g.id} value={g.id}>{g.nama}</option>)}
                </select>
                <input name="ruang" defaultValue={r.ruang ?? ""} placeholder="Ruang" style={{ flex: 1, minWidth: 120 }} />
                <button className="btn kecil sek">Simpan</button>
              </form>
              <table>
                <thead><tr><th>Mapel</th><th>Guru</th><th>JP</th><th></th></tr></thead>
                <tbody>{mp.map((b) => (
                  <tr key={b.id}><td>{b.mapel}</td><td className="small">{b.guru || <span className="badge err">Kosong</span>}</td><td>{b.jam_per_minggu}</td>
                    <td><form action={hapusMapel}><input type="hidden" name="id" value={b.id} /><button className="btn kecil sek" title="Hapus">✕</button></form></td></tr>))}
                  <tr><td colSpan={2}><b>Total jam per minggu</b></td><td><b>{jam}</b></td><td></td></tr>
                </tbody>
              </table>
              <form action={tambahMapel} className="row" style={{ marginTop: 10 }}>
                <input type="hidden" name="rombel_id" value={r.id} />
                <select name="mapel" required style={{ flex: 2, minWidth: 160 }}>{MAPEL.map((m) => <option key={m}>{m}</option>)}</select>
                <select name="ptk" style={{ flex: 2, minWidth: 140 }}><option value="">— guru —</option>{guru.map((g) => <option key={g.id} value={g.id}>{g.nama}</option>)}</select>
                <input name="jam" type="number" min="1" max="10" placeholder="JP" style={{ width: 70 }} />
                <button className="btn kecil">+ Mapel</button>
              </form>
            </div>
          );
        })}
        <form action={tambahRombel} className="card" style={{ borderStyle: "dashed" }}>
          <h2>Tambah rombel</h2>
          <div className="form-grid">
            <label className="f">Nama rombel<input name="nama" required placeholder="Kelas 3A" /></label>
            <label className="f">Tingkat<select name="tingkat">{[1, 2, 3, 4, 5, 6].map((t) => <option key={t}>{t}</option>)}</select></label>
            <label className="f">Wali kelas<select name="wali"><option value="">— pilih —</option>{guru.map((g) => <option key={g.id} value={g.id}>{g.nama}</option>)}</select></label>
            <label className="f">Ruang<input name="ruang" /></label>
          </div>
          <div style={{ marginTop: 12 }}><button className="btn or">+ Tambah rombel</button></div>
        </form>
      </div>
    </>
  );
}
