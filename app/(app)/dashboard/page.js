import Link from "next/link";
import { jalankanValidasi, MENU } from "@/lib/validasi";
import { q } from "@/lib/db";
import "./dash.css";

const VERSI = [["operator", "1 · Operator Dapodik"], ["kepsek", "2 · Kepala Sekolah & Akreditasi"], ["ringkas", "3 · Ringkas (gaya HP)"]];
const HREF = { Sekolah: "/sekolah", PTK: "/ptk", "Peserta Didik": "/siswa", Rombel: "/rombel", Sarpras: "/sarpras" };

export default async function Page({ searchParams }) {
  const sp = await searchParams;
  const v = sp?.v && VERSI.some(([k]) => k === sp.v) ? sp.v : "operator";
  const data = await jalankanValidasi();
  const [sem] = await q("SELECT * FROM semester WHERE aktif");
  return (
    <>
      <div className="row between" style={{ marginBottom: 16 }}>
        <div><h1 style={{ margin: 0 }}>Dashboard</h1><span className="muted small">Pilih contoh tampilan</span></div>
        <div className="switch">{VERSI.map(([k, l]) => <Link key={k} href={`/dashboard?v=${k}`} className={v === k ? "on" : ""}>{l}</Link>)}</div>
      </div>
      {v === "operator" && <Operator d={data} sem={sem} />}
      {v === "kepsek" && <Kepsek d={data} sem={sem} />}
      {v === "ringkas" && <Ringkas d={data} sem={sem} />}
    </>
  );
}

function Timeline() {
  const T = [
    ["28 Agu 2026", "Dapodik 2027.b rilis (semester ganjil)", false],
    ["Des 2026", "Tahap 1 aplikasi: lengkapi data di sini", true],
    ["± pertengahan Jan 2027", "Perkiraan rilis Dapodik semester genap", false],
    ["± 22 Jan – 28 Mei 2027", "Perkiraan jendela persetujuan GTK baru/mutasi (pola semester lalu)", false],
    ["Feb – Apr 2027", "Tahap 2: bank dokumen akreditasi IASP 2024", false],
  ];
  return <div className="timeline">{T.map(([w, t, now]) => <div key={w} className={"t" + (now ? " now" : "")}><b className="small">{w}</b><div className="small muted">{t}</div></div>)}</div>;
}

function Operator({ d, sem }) {
  const nErr = d.isu.filter((x) => x.level === "error").length;
  return (
    <div className="grid g3" style={{ alignItems: "start" }}>
      <div className="card span2" style={{ background: "var(--cokelat)", color: "#fff", border: 0 }}>
        <div className="row between">
          <div>
            <div className="small" style={{ opacity: .8 }}>Kesiapan data semester {sem?.tahun_ajaran} {sem?.periode}</div>
            <div style={{ fontSize: "2.6rem", fontWeight: 800, lineHeight: 1.1 }}>{d.total}%</div>
            <div className="small" style={{ opacity: .9 }}>{nErr} kesalahan wajib · {d.isu.length - nErr} peringatan</div>
            <div className="row" style={{ marginTop: 14 }}>
              <Link href="/validasi" className="btn or">Perbaiki sekarang</Link>
              <a href="/api/ekspor/siswa" className="btn sek">Ekspor siswa</a>
            </div>
          </div>
          <div className="ring" style={{ "--p": d.total }}><div>{d.total}%</div></div>
        </div>
      </div>
      <div className="card"><h3>Tenggat & jadwal</h3><Timeline /></div>

      <div className="card span2">
        <h2>Kelengkapan per menu Dapodik</h2>
        {MENU.map((m) => (
          <Link href={HREF[m]} key={m} style={{ display: "block", color: "inherit", padding: "8px 0" }}>
            <div className="row between small"><b>{m}</b><span>{d.persen[m]}% · {d.isu.filter((x) => x.menu === m).length} isu</span></div>
            <div className={"bar" + (d.persen[m] === 100 ? " g" : "")}><i style={{ width: `${d.persen[m]}%` }} /></div>
          </Link>))}
      </div>
      <div className="card">
        <h2>Antrian perbaikan</h2>
        {d.isu.filter((x) => x.level === "error").slice(0, 7).map((x, i) => (
          <Link key={i} href={x.href} className="isu" style={{ color: "inherit" }}><span className={`dot ${x.level}`} /><div><b className="small">{x.nama}</b><div className="small muted">{x.pesan}</div></div></Link>))}
        <Link href="/validasi" className="small">Lihat semua →</Link>
      </div>
      <div className="grid g4 keep2 span2" style={{ gridColumn: "1/-1" }}>
        {[["Peserta didik", d.jumlah.pd, "/siswa"], ["PTK", d.jumlah.ptk, "/ptk"], ["Rombel", d.jumlah.rombel, "/rombel"], ["Data sarpras", d.jumlah.sarpras, "/sarpras"]].map(([l, n, h]) => (
          <Link href={h} key={l} className="card kpi" style={{ color: "inherit" }}><span className="l">{l}</span><span className="n">{n}</span></Link>))}
      </div>
    </div>
  );
}

function Kepsek({ d, sem }) {
  const guru = d.ptk.filter((p) => /guru|kepala/i.test(p.jenis_ptk || "")).length;
  const L = d.pd.filter((p) => p.jk === "L").length;
  const kip = d.pd.filter((p) => p.penerima_kip).length;
  const status = {}; d.ptk.forEach((p) => { const k = p.status_kepegawaian || "Belum diisi"; status[k] = (status[k] || 0) + 1; });
  const maxN = Math.max(1, ...d.rombel.map((r) => r.n_siswa));
  const iasp = [
    ["Kinerja pendidik", d.persen.PTK, "Data PTK, SK, kualifikasi"],
    ["Kepemimpinan kepala sekolah", Math.round((d.persen.Sekolah + (sem?.status !== "draf" ? 100 : 40)) / 2), "Identitas & legalitas, persetujuan data"],
    ["Iklim lingkungan belajar", d.persen.Sarpras, "Sarpras, ruang, kondisi"],
    ["Hasil belajar peserta didik", Math.round((d.persen["Peserta Didik"] + d.persen.Rombel) / 2), "Data siswa, rombel, pembelajaran"],
  ];
  const dok = ["KOSP", "RKT", "RKAS", "Kalender akademik", "Contoh perencanaan pembelajaran", "Foto/video lingkungan belajar"];
  return (
    <div className="grid">
      <div className="hero">
        <div className="row between">
          <div>
            <span className="badge" style={{ background: "var(--oranye)", color: "#fff" }}>Menuju akreditasi BAN-PDM</span>
            <h1 style={{ marginTop: 8 }}>Assalamu’alaikum, Bapak/Ibu Kepala Sekolah</h1>
            <p style={{ margin: 0, opacity: .9 }}>Semester {sem?.tahun_ajaran} {sem?.periode} · status data <b>{sem?.status}</b></p>
          </div>
          <div className="ring" style={{ "--p": d.total }}><div>{d.total}%</div></div>
        </div>
      </div>
      <div className="grid g4 keep2">
        <div className="card kpi"><span className="l">Peserta didik</span><span className="n">{d.pd.length}</span><span className="small muted">{L} L · {d.pd.length - L} P</span></div>
        <div className="card kpi"><span className="l">Guru</span><span className="n">{guru}</span><span className="small muted">{d.ptk.length - guru} tendik</span></div>
        <div className="card kpi"><span className="l">Rasio siswa : guru</span><span className="n">{guru ? (d.pd.length / guru).toFixed(1) : "—"}</span><span className="small muted">per guru</span></div>
        <div className="card kpi"><span className="l">Penerima KIP/PIP</span><span className="n">{kip}</span><span className="small muted">acuan DTSEN</span></div>
      </div>
      <div className="grid g3">
        <div className="card">
          <h2>Siswa per rombel</h2>
          <div className="vbars">
            {d.rombel.map((r) => (
              <div className="col" key={r.id}>
                <b className="small">{r.n_siswa}</b>
                <div className="stack" style={{ height: `${(r.n_siswa / maxN) * 75}%` }}>
                  <div style={{ flex: 1, background: "var(--cokelat)" }} />
                </div>
                <span className="small muted">{r.nama.replace("Kelas ", "")}</span>
              </div>))}
            {[3, 4, 5, 6].filter((t) => !d.rombel.some((r) => r.tingkat === t)).map((t) => (
              <div className="col" key={t}><span className="small muted" style={{ marginBottom: 4 }}>—</span><div className="stack" style={{ height: 4, background: "var(--krem-2)" }} /><span className="small muted">{t}</span></div>))}
          </div>
          <div className="legend"><span><i style={{ background: "var(--cokelat)" }} />Siswa aktif</span><span><i style={{ background: "var(--krem-2)" }} />Kelas belum dibuka</span></div>
        </div>
        <div className="card">
          <h2>Status kepegawaian PTK</h2>
          {Object.entries(status).map(([k, n]) => (
            <div key={k} style={{ padding: "6px 0" }}><div className="row between small"><span>{k}</span><b>{n}</b></div><div className="bar"><i style={{ width: `${(n / d.ptk.length) * 100}%` }} /></div></div>))}
          <p className="small muted">Belum ber-NUPTK: <b>{d.ptk.filter((p) => !p.nuptk).length}</b> orang</p>
        </div>
        <div className="card">
          <h2>Dokumen Sispena</h2>
          {dok.map((x) => <div key={x} className="row between small" style={{ padding: "6px 0", borderBottom: "1px dashed var(--garis)" }}><span>{x}</span><span className="badge warn">Belum</span></div>)}
          <p className="small muted">Modul bank dokumen masuk tahap 2 (Feb–Apr 2027).</p>
        </div>
      </div>
      <div className="card">
        <div className="row between"><h2 style={{ margin: 0 }}>Kesiapan data per komponen IASP 2024</h2><span className="badge ungu">Indikator data internal, bukan skor resmi</span></div>
        <div className="grid g4 keep2" style={{ marginTop: 12 }}>
          {iasp.map(([k, p, s]) => (
            <div key={k} style={{ background: "var(--krem)", borderRadius: 12, padding: 14 }}>
              <div className="small" style={{ fontWeight: 700, color: "var(--cokelat-tua)", minHeight: 40 }}>{k}</div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800 }}>{p}%</div>
              <div className="bar"><i style={{ width: `${p}%` }} /></div>
              <div className="small muted" style={{ marginTop: 6 }}>{s}</div>
            </div>))}
        </div>
      </div>
    </div>
  );
}

function Ringkas({ d, sem }) {
  const T = [["/siswa/baru", "➕", "Siswa baru", "#FDE9D6"], ["/siswa", "🎒", "Siswa", "#F4ECDF"], ["/ptk", "👩‍🏫", "Guru", "#EFE3F5"], ["/rombel", "📚", "Rombel", "#DDF1FA"],
    ["/sekolah", "🏫", "Sekolah", "#F4ECDF"], ["/sarpras", "🏗️", "Sarpras", "#E3F1E7"], ["/validasi", "✅", "Validasi", "#F8E1DE"], ["/api/ekspor/siswa", "⬇️", "Ekspor", "#FBEFD6"]];
  return (
    <div style={{ maxWidth: 560, margin: "0 auto" }} className="grid">
      <div className="hero" style={{ padding: 18 }}>
        <div className="row between" style={{ flexWrap: "nowrap" }}>
          <div>
            <div className="small" style={{ opacity: .85 }}>{sem?.tahun_ajaran} · {sem?.periode}</div>
            <h2 style={{ color: "#fff", margin: "2px 0 6px" }}>Data Dapodik {d.total}% siap</h2>
            <div className="small" style={{ opacity: .9 }}>{d.isu.filter((x) => x.level === "error").length} hal perlu diperbaiki</div>
          </div>
          <div className="ring" style={{ "--p": d.total, width: 90, height: 90 }}><div style={{ width: 68, height: 68, fontSize: "1.1rem" }}>{d.total}%</div></div>
        </div>
      </div>
      <div className="tiles">
        {T.map(([h, i, l, bg]) => <Link key={l} href={h} className="tile"><div className="ic" style={{ background: bg }}>{i}</div>{l}</Link>)}
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(3,1fr)" }}>
        {[["Siswa", d.jumlah.pd], ["PTK", d.jumlah.ptk], ["Rombel", d.jumlah.rombel]].map(([l, n]) => (
          <div key={l} className="card" style={{ padding: 12, textAlign: "center" }}><div style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--cokelat-tua)" }}>{n}</div><div className="small muted">{l}</div></div>))}
      </div>
      <div className="card">
        <div className="row between"><h3 style={{ margin: 0 }}>Tugas hari ini</h3><Link href="/validasi" className="small">Semua</Link></div>
        {d.isu.filter((x) => x.level === "error").slice(0, 5).map((x, i) => (
          <Link key={i} href={x.href} className="isu" style={{ color: "inherit" }}><span className={`dot ${x.level}`} /><div><b className="small">{x.pesan}</b><div className="small muted">{x.nama}</div></div></Link>))}
      </div>
      <div className="card"><h3>Jadwal penting</h3><Timeline /></div>
    </div>
  );
}
