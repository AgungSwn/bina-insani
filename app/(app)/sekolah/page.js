import Fields from "@/components/Field";
import { SEKOLAH_FIELDS } from "@/lib/fields";
import { q } from "@/lib/db";
import { simpanSekolah } from "@/app/actions";

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const [s] = await q("SELECT * FROM sekolah WHERE id=1");
  return (
    <>
      <div className="row between"><div><h1>Identitas Sekolah</h1><p className="muted small" style={{ marginTop: -4 }}>Sesuai menu Sekolah di Dapodik. Koordinat dan foto sekolah juga dicek lewat Vervalsp.</p></div></div>
      {sp?.ok && <div className="flash">Tersimpan.</div>}
      <form action={simpanSekolah} className="card">
        <Fields fields={SEKOLAH_FIELDS} data={s} />
        <div className="sticky-save"><button className="btn">Simpan identitas</button></div>
      </form>
    </>
  );
}
