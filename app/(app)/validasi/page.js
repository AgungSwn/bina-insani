import Link from "next/link";
import { jalankanValidasi, MENU } from "@/lib/validasi";
import { q } from "@/lib/db";
import { setStatusSemester } from "@/app/actions";
import { tgl } from "@/lib/util";

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const v = await jalankanValidasi();
  const [sem] = await q("SELECT * FROM semester WHERE aktif");
  const logs = await q("SELECT * FROM audit_log ORDER BY id DESC LIMIT 8");
  const menu = sp?.menu;
  const isu = menu ? v.isu.filter((x) => x.menu === menu) : v.isu;
  const nErr = v.isu.filter((x) => x.level === "error").length;
  return (
    <>
      <h1>Validasi & Ekspor</h1>
      <p className="muted small" style={{ marginTop: -4 }}>Cek di sini dulu sampai bersih, lalu ekspor dan input ke aplikasi Dapodik resmi.</p>
      <div className="grid g3" style={{ marginBottom: 16 }}>
        <div className="card"><div className="row between"><div><div className="muted small">Kelengkapan total</div><div style={{ fontSize: "2rem", fontWeight: 800 }}>{v.total}%</div></div>
          <div className="ring light" style={{ "--p": v.total, width: 80, height: 80 }}><div style={{ width: 60, height: 60, fontSize: "1rem" }}>{v.total}</div></div></div></div>
        <div className="card"><div className="muted small">Kesalahan (wajib diperbaiki)</div><div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--merah)" }}>{nErr}</div><div className="small muted">{v.isu.length - nErr} peringatan</div></div>
        <div className="card">
          <div className="muted small">Status semester {sem?.tahun_ajaran} {sem?.periode}</div>
          <div style={{ fontSize: "1.3rem", fontWeight: 800, textTransform: "capitalize" }}>{sem?.status}</div>
          <form action={setStatusSemester} className="row" style={{ marginTop: 8 }}>
            <select name="status" defaultValue={sem?.status} style={{ flex: 1 }}><option value="draf">Draf</option><option value="final">Final (disetujui kepsek)</option><option value="tersinkron">Tersinkron ke Dapodik</option></select>
            <button className="btn kecil">Ubah</button>
          </form>
          {sem?.tgl_sinkron && <div className="small muted">Sinkron terakhir {tgl(sem.tgl_sinkron)}</div>}
        </div>
      </div>
      <div className="grid g3">
        <div className="card span2">
          <div className="switch" style={{ marginBottom: 10 }}>
            <Link href="/validasi" className={!menu ? "on" : ""}>Semua ({v.isu.length})</Link>
            {MENU.map((m) => <Link key={m} href={`/validasi?menu=${encodeURIComponent(m)}`} className={menu === m ? "on" : ""}>{m} ({v.isu.filter((x) => x.menu === m).length})</Link>)}
          </div>
          {isu.length === 0 && <p className="muted">Tidak ada masalah. 🎉</p>}
          {isu.map((x, i) => (
            <Link href={x.href} key={i} className="isu" style={{ color: "inherit" }}>
              <span className={`dot ${x.level}`} />
              <div style={{ flex: 1 }}><b>{x.nama}</b><div className="small muted">{x.pesan}</div></div>
              <span className="badge">{x.menu}</span>
            </Link>))}
        </div>
        <div className="grid" style={{ alignContent: "start" }}>
          <div className="card">
            <h2>Ekspor Excel (CSV)</h2>
            <p className="small muted">Urutan kolom mengikuti isian Dapodik. Buka dengan Excel.</p>
            <div className="grid">
              {[["ptk", "PTK"], ["siswa", "Peserta didik"], ["rombel", "Rombel & anggota"], ["pembelajaran", "Pembelajaran"], ["sarpras", "Sarpras"], ["validasi", "Daftar kesalahan"]].map(([k, l]) => (
                <a key={k} href={`/api/ekspor/${k}`} className="btn sek" style={{ justifyContent: "space-between" }}>{l}<span>⬇</span></a>))}
            </div>
          </div>
          <div className="card">
            <h2>Log perubahan</h2>
            {logs.map((l) => <div key={l.id} className="small" style={{ padding: "4px 0", borderBottom: "1px dashed var(--garis)" }}><b>{l.aksi}</b> {l.tabel} {l.ringkas && `· ${l.ringkas}`}<div className="muted">{new Date(l.waktu).toLocaleString("id-ID", { timeZone: "Asia/Jakarta" })}</div></div>)}
          </div>
        </div>
      </div>
    </>
  );
}
