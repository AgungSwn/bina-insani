import Link from "next/link";
import Fields from "@/components/Field";
import { PTK_FIELDS } from "@/lib/fields";
import { q } from "@/lib/db";
import { simpanPtk, nonaktifkan } from "@/app/actions";
import { jalankanValidasi } from "@/lib/validasi";

export default async function Page({ params }) {
  const { id } = await params;
  const baru = id === "baru";
  const [r] = baru ? [{}] : await q("SELECT * FROM ptk WHERE id=$1", [id]);
  const isu = baru ? [] : (await jalankanValidasi()).isu.filter((x) => x.href === `/ptk/${id}`);
  return (
    <>
      <Link href="/ptk" className="small">‹ Kembali ke daftar PTK</Link>
      <h1 style={{ marginTop: 6 }}>{baru ? "Tambah PTK" : r.nama}</h1>
      {isu.length > 0 && <div className="alert" style={{ marginBottom: 14 }}><b>Perlu dilengkapi:</b> {isu.map((x) => x.pesan).join(" · ")}</div>}
      <form action={simpanPtk} className="card">
        <input type="hidden" name="id" value={id} />
        <Fields fields={PTK_FIELDS} data={r} />
        <div className="sticky-save"><button className="btn">Simpan</button></div>
      </form>
      {!baru && <form action={nonaktifkan} style={{ marginTop: 12 }}><input type="hidden" name="id" value={id} /><input type="hidden" name="tabel" value="ptk" /><button className="btn merah kecil">Nonaktifkan PTK (mutasi/keluar)</button></form>}
    </>
  );
}
