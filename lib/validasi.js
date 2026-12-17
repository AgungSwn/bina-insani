import { q } from "@/lib/db";

const d16 = (v) => /^\d{16}$/.test(v || "");
const d10 = (v) => /^\d{10}$/.test(v || "");

export const MENU = ["Sekolah", "PTK", "Peserta Didik", "Rombel", "Sarpras"];

export async function jalankanValidasi() {
  const [sek] = await q("SELECT * FROM sekolah WHERE id=1");
  const ptk = await q("SELECT * FROM ptk WHERE aktif ORDER BY nama");
  const pd = await q("SELECT p.*, (SELECT count(*) FROM anggota_rombel a JOIN rombel r ON r.id=a.rombel_id JOIN semester s ON s.id=r.semester_id AND s.aktif WHERE a.pd_id=p.id)::int AS n_rombel FROM peserta_didik p WHERE aktif ORDER BY nama");
  const rombel = await q("SELECT r.*, (SELECT count(*) FROM anggota_rombel a WHERE a.rombel_id=r.id)::int AS n_siswa, (SELECT count(*) FROM pembelajaran b WHERE b.rombel_id=r.id)::int AS n_mapel, (SELECT count(*) FROM pembelajaran b WHERE b.rombel_id=r.id AND b.ptk_id IS NULL)::int AS n_tanpa_guru FROM rombel r JOIN semester s ON s.id=r.semester_id AND s.aktif ORDER BY tingkat, nama");
  const sarpras = await q("SELECT * FROM sarpras ORDER BY kategori, nama");

  const isu = [];
  const add = (menu, level, nama, pesan, href) => isu.push({ menu, level, nama, pesan, href });
  const cek = { Sekolah: [0, 0], PTK: [0, 0], "Peserta Didik": [0, 0], Rombel: [0, 0], Sarpras: [0, 0] };
  const tally = (menu, ok) => { cek[menu][1]++; if (ok) cek[menu][0]++; };

  const sReq = [
    ["npsn", "NPSN belum diisi atau bukan 8 digit", (v) => /^\d{8}$/.test(v || "")],
    ["sk_pendirian", "Nomor SK pendirian kosong"], ["tgl_sk_pendirian", "Tanggal SK pendirian kosong"],
    ["sk_izin", "Nomor SK izin operasional kosong"], ["tgl_sk_izin", "Tanggal SK izin operasional kosong"],
    ["desa", "Desa/kelurahan kosong (Dapodik minta alamat sampai kelurahan)"], ["rt_rw", "RT/RW kosong"],
    ["lintang", "Koordinat lintang kosong"], ["bujur", "Koordinat bujur kosong"],
    ["kepala_sekolah", "Nama kepala sekolah belum diisi", (v) => v && !v.startsWith("(")],
    ["telepon", "Telepon sekolah kosong"], ["email", "Email sekolah kosong"],
    ["daya_listrik", "Daya listrik kosong"], ["akses_internet", "Akses internet kosong"],
  ];
  for (const [k, pesan, fn] of sReq) {
    const ok = fn ? fn(sek?.[k]) : !!sek?.[k];
    tally("Sekolah", ok);
    if (!ok) add("Sekolah", "error", sek?.nama || "Sekolah", pesan, "/sekolah");
  }

  const nikPtk = {};
  for (const p of ptk) {
    const r = [
      [d16(p.nik), "NIK harus 16 digit", "error"],
      [!!p.tgl_lahir, "Tanggal lahir kosong", "error"],
      [!!p.jenis_ptk, "Jenis PTK kosong", "error"],
      [!!p.status_kepegawaian, "Status kepegawaian kosong", "error"],
      [!!p.sk_pengangkatan, "Nomor SK pengangkatan kosong", "error"],
      [!!p.tmt, "TMT pengangkatan kosong", "error"],
      [!!p.hp, "Nomor HP kosong", "peringatan"],
      [!!p.nuptk || p.jenis_ptk === "Tenaga Administrasi", "Belum punya NUPTK (ajukan lewat Info GTK)", "peringatan"],
    ];
    for (const [ok, pesan, lv] of r) { tally("PTK", ok); if (!ok) add("PTK", lv, p.nama, pesan, `/ptk/${p.id}`); }
    if (p.nik) (nikPtk[p.nik] ||= []).push(p);
  }
  for (const list of Object.values(nikPtk)) if (list.length > 1) for (const p of list) add("PTK", "error", p.nama, "NIK ganda dengan PTK lain", `/ptk/${p.id}`);

  const nikPd = {};
  for (const p of pd) {
    const r = [
      [d16(p.nik), "NIK harus 16 digit (cek ke KK)", "error"],
      [d16(p.no_kk), "Nomor KK harus 16 digit", "error"],
      [d10(p.nisn), "NISN kosong atau bukan 10 digit", "peringatan"],
      [!!p.tgl_lahir, "Tanggal lahir kosong", "error"],
      [!!p.jk, "Jenis kelamin kosong", "error"],
      [!!p.nama_ibu, "Nama ibu kandung kosong", "error"],
      [!!p.status_ayah, "Status hidup ayah kosong (kolom baru Dapodik)", "error"],
      [!!p.status_ibu, "Status hidup ibu kosong (kolom baru Dapodik)", "error"],
      [!p.penerima_kip || !!p.no_kip, "Penerima KIP tetapi nomor KIP kosong", "peringatan"],
      [p.n_rombel > 0, "Belum masuk rombel semester aktif", "error"],
    ];
    for (const [ok, pesan, lv] of r) { tally("Peserta Didik", ok); if (!ok) add("Peserta Didik", lv, p.nama, pesan, `/siswa/${p.id}`); }
    if (p.nik) (nikPd[p.nik] ||= []).push(p);
  }
  for (const list of Object.values(nikPd)) if (list.length > 1) for (const p of list) add("Peserta Didik", "error", p.nama, "NIK ganda dengan siswa lain", `/siswa/${p.id}`);

  for (const r of rombel) {
    const c = [
      [!!r.wali_kelas_id, "Wali kelas belum ditentukan", "error"],
      [r.n_siswa > 0, "Rombel belum punya anggota", "error"],
      [r.n_mapel > 0, "Belum ada pembelajaran (mapel)", "error"],
      [r.n_tanpa_guru === 0, `${r.n_tanpa_guru} mapel belum ada guru pengampu`, "error"],
      [!!r.ruang, "Ruang kelas belum diisi", "peringatan"],
    ];
    for (const [ok, pesan, lv] of c) { tally("Rombel", ok); if (!ok) add("Rombel", lv, r.nama, pesan, "/rombel"); }
  }
  if (rombel.length === 0) { tally("Rombel", false); add("Rombel", "error", "Semester aktif", "Belum ada rombel", "/rombel"); }

  const kat = new Set(sarpras.map((s) => s.kategori));
  for (const k of ["Tanah", "Bangunan", "Ruang", "Buku"]) { const ok = kat.has(k); tally("Sarpras", ok); if (!ok) add("Sarpras", "error", k, `Data ${k.toLowerCase()} belum ada`, "/sarpras"); }
  for (const s of sarpras.filter((s) => ["Tanah", "Bangunan", "Ruang"].includes(s.kategori))) {
    const c = [[!!s.luas, "Luas belum diisi"], [!!s.kondisi, "Kondisi belum diisi"], [!!s.kepemilikan, "Kepemilikan belum diisi"]];
    for (const [ok, pesan] of c) { tally("Sarpras", ok); if (!ok) add("Sarpras", "error", s.nama, pesan, "/sarpras"); }
  }

  const persen = Object.fromEntries(Object.entries(cek).map(([m, [ok, n]]) => [m, n ? Math.round((ok / n) * 100) : 0]));
  const totOk = Object.values(cek).reduce((a, [ok]) => a + ok, 0);
  const totN = Object.values(cek).reduce((a, [, n]) => a + n, 0);
  return { isu, persen, total: totN ? Math.round((totOk / totN) * 100) : 0, jumlah: { ptk: ptk.length, pd: pd.length, rombel: rombel.length, sarpras: sarpras.length }, sekolah: sek, ptk, pd, rombel, sarpras };
}
