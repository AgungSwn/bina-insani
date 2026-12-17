import { q } from "@/lib/db";
import { tambahSarpras, hapusSarpras } from "@/app/actions";
const KAT = ["Tanah", "Bangunan", "Ruang", "Sarana", "Buku"];

export default async function Page() {
  const rows = await q("SELECT * FROM sarpras ORDER BY array_position(ARRAY['Tanah','Bangunan','Ruang','Sarana','Buku'], kategori), nama");
  return (
    <>
      <h1>Sarana & Prasarana</h1>
      <p className="muted small" style={{ marginTop: -4 }}>Tanah, bangunan, ruang, sarana, dan buku wajib lengkap di Dapodik. Gedung dipakai bersama PAUD dan TK, catat ruang yang dipakai SD.</p>
      <div className="grid g4 keep2" style={{ marginBottom: 16 }}>
        {KAT.slice(0, 4).map((k) => { const r = rows.filter((x) => x.kategori === k); return (
          <div className="card kpi" key={k}><span className="l">{k}</span><span className="n">{r.length}</span><span className="small muted">{r.reduce((a, x) => a + Number(x.luas || 0), 0)} m²</span></div>); })}
      </div>
      {KAT.map((k) => { const r = rows.filter((x) => x.kategori === k); if (!r.length) return null; return (
        <div key={k} style={{ marginBottom: 18 }}>
          <h2>{k}</h2>
          <div className="table-wrap">
            <table><thead><tr><th>Nama</th><th>Kepemilikan</th><th>Ukuran</th><th>Jumlah</th><th>Kondisi</th><th></th></tr></thead>
              <tbody>{r.map((x) => (
                <tr key={x.id}><td><b>{x.nama}</b>{x.keterangan && <div className="muted small">{x.keterangan}</div>}</td>
                  <td>{x.kepemilikan || <span className="badge err">Kosong</span>}</td>
                  <td>{x.luas ? `${x.panjang && x.lebar ? `${Number(x.panjang)}×${Number(x.lebar)} m · ` : ""}${Number(x.luas)} m²` : (["Sarana", "Buku"].includes(k) ? "—" : <span className="badge err">Kosong</span>)}</td>
                  <td>{x.jumlah}</td>
                  <td>{x.kondisi ? <span className={`badge ${x.kondisi === "Baik" ? "ok" : "warn"}`}>{x.kondisi}</span> : <span className="badge err">Kosong</span>}</td>
                  <td><form action={hapusSarpras}><input type="hidden" name="id" value={x.id} /><button className="btn kecil sek">✕</button></form></td></tr>))}
              </tbody></table>
          </div>
        </div>); })}
      <form action={tambahSarpras} className="card" style={{ borderStyle: "dashed" }}>
        <h2>Tambah data sarpras</h2>
        <div className="form-grid">
          <label className="f">Kategori<select name="kategori">{KAT.map((k) => <option key={k}>{k}</option>)}</select></label>
          <label className="f">Nama<input name="nama" required placeholder="Ruang Kelas 3A" /></label>
          <label className="f">Kepemilikan<select name="kepemilikan"><option value="">— pilih —</option><option>Milik yayasan</option><option>Sewa</option><option>Pinjam pakai</option><option>Hibah</option></select></label>
          <label className="f">Kondisi<select name="kondisi"><option value="">— pilih —</option><option>Baik</option><option>Rusak ringan</option><option>Rusak sedang</option><option>Rusak berat</option></select></label>
          <label className="f">Panjang (m)<input name="panjang" inputMode="decimal" /></label>
          <label className="f">Lebar (m)<input name="lebar" inputMode="decimal" /></label>
          <label className="f">Luas (m², otomatis jika kosong)<input name="luas" inputMode="decimal" /></label>
          <label className="f">Jumlah<input name="jumlah" type="number" min="1" defaultValue="1" /></label>
          <label className="f wide">Keterangan<input name="keterangan" /></label>
        </div>
        <div style={{ marginTop: 12 }}><button className="btn or">+ Simpan</button></div>
      </form>
    </>
  );
}
