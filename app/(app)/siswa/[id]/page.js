import Link from "next/link";
import Fields from "@/components/Field";
import { PD_FIELDS } from "@/lib/fields";
import { q } from "@/lib/db";
import { simpanPd, nonaktifkan } from "@/app/actions";
import { jalankanValidasi } from "@/lib/validasi";

export default async function Page({ params }) {
  const { id } = await params;
  const baru = id === "baru";
  const [r] = baru ? [{ agama: "Islam", jenis_pendaftaran: "Siswa baru" }] : await q("SELECT * FROM peserta_didik WHERE id=$1", [id]);
  const rombel = await q("SELECT r.id, r.nama FROM rombel r JOIN semester s ON s.id=r.semester_id AND s.aktif ORDER BY tingkat, nama");
  const [cur] = baru ? [] : await q("SELECT a.rombel_id FROM anggota_rombel a JOIN rombel r ON r.id=a.rombel_id JOIN semester s ON s.id=r.semester_id AND s.aktif WHERE a.pd_id=$1", [id]);
  const isu = baru ? [] : (await jalankanValidasi()).isu.filter((x) => x.href === `/siswa/${id}`);
  return (
    <>
      <Link href="/siswa" className="small">‹ Kembali ke daftar siswa</Link>
      <h1 style={{ marginTop: 6 }}>{baru ? "Tambah peserta didik" : r.nama}</h1>
      {isu.length > 0 && <div className="alert" style={{ marginBottom: 14 }}><b>Perlu dilengkapi:</b> {isu.map((x) => x.pesan).join(" · ")}</div>}
      <form action={simpanPd} className="card">
        <input type="hidden" name="id" value={id} />
        <div className="form-grid" style={{ marginBottom: 10 }}>
          <label className="f">Rombel semester aktif
            <select name="rombel_id" defaultValue={cur?.rombel_id ?? ""}>
              <option value="">— belum —</option>
              {rombel.map((x) => <option key={x.id} value={x.id}>{x.nama}</option>)}
            </select>
          </label>
        </div>
        <Fields fields={PD_FIELDS} data={r} />
        <div className="sticky-save"><button className="btn">Simpan</button></div>
      </form>
      {!baru && <form action={nonaktifkan} style={{ marginTop: 12 }}><input type="hidden" name="id" value={id} /><input type="hidden" name="tabel" value="pd" /><button className="btn merah kecil">Keluarkan dari daftar aktif (mutasi/keluar)</button></form>}
    </>
  );
}
