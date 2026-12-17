export const PTK_FIELDS = [
  { grup: "Identitas" },
  { k: "nama", l: "Nama lengkap (dengan gelar)", req: true },
  { k: "nik", l: "NIK", ph: "16 digit sesuai KTP", inputMode: "numeric" },
  { k: "nuptk", l: "NUPTK", ph: "Kosongkan jika belum punya", inputMode: "numeric" },
  { k: "nip", l: "NIP", ph: "Jika PNS/PPPK" },
  { k: "jk", l: "Jenis kelamin", opts: ["L", "P"] },
  { k: "tempat_lahir", l: "Tempat lahir" },
  { k: "tgl_lahir", l: "Tanggal lahir", type: "date" },
  { grup: "Kepegawaian" },
  { k: "jenis_ptk", l: "Jenis PTK", opts: ["Kepala Sekolah", "Guru Kelas", "Guru Mapel", "Guru BK", "Tenaga Administrasi", "Tenaga Perpustakaan", "Penjaga Sekolah", "Lainnya"] },
  { k: "status_kepegawaian", l: "Status kepegawaian", opts: ["GTY/PTY", "Honor Sekolah", "Guru Honor Daerah", "PNS", "PPPK"] },
  { k: "sk_pengangkatan", l: "Nomor SK pengangkatan" },
  { k: "tmt", l: "TMT pengangkatan", type: "date" },
  { grup: "Pendidikan dan kontak" },
  { k: "pendidikan", l: "Pendidikan terakhir", opts: ["SMA/sederajat", "D3", "D4", "S1", "S2", "S3"] },
  { k: "jurusan", l: "Jurusan" },
  { k: "sertifikasi", l: "Sertifikasi pendidik", opts: ["Sudah", "Belum", "-"] },
  { k: "hp", l: "Nomor HP", inputMode: "tel" },
  { k: "email", l: "Email", type: "email" },
];

export const PD_FIELDS = [
  { grup: "Identitas siswa" },
  { k: "nama", l: "Nama lengkap (sesuai akta)", req: true },
  { k: "nisn", l: "NISN", ph: "10 digit", inputMode: "numeric" },
  { k: "nik", l: "NIK", ph: "16 digit sesuai KK", inputMode: "numeric" },
  { k: "no_kk", l: "Nomor KK", ph: "16 digit", inputMode: "numeric" },
  { k: "nipd", l: "NIPD / nomor induk sekolah" },
  { k: "jk", l: "Jenis kelamin", opts: ["L", "P"] },
  { k: "tempat_lahir", l: "Tempat lahir" },
  { k: "tgl_lahir", l: "Tanggal lahir", type: "date" },
  { k: "agama", l: "Agama", opts: ["Islam", "Kristen", "Katolik", "Hindu", "Buddha", "Konghucu"] },
  { k: "alamat", l: "Alamat", wide: true },
  { grup: "Orang tua / wali" },
  { k: "nama_ayah", l: "Nama ayah" },
  { k: "nik_ayah", l: "NIK ayah", inputMode: "numeric" },
  { k: "status_ayah", l: "Status hidup ayah (baru di Dapodik 2027)", opts: ["Masih hidup", "Sudah meninggal", "Tidak diketahui"] },
  { k: "pekerjaan_ayah", l: "Pekerjaan ayah" },
  { k: "nama_ibu", l: "Nama ibu kandung" },
  { k: "nik_ibu", l: "NIK ibu", inputMode: "numeric" },
  { k: "status_ibu", l: "Status hidup ibu (baru di Dapodik 2027)", opts: ["Masih hidup", "Sudah meninggal", "Tidak diketahui"] },
  { k: "pekerjaan_ibu", l: "Pekerjaan ibu" },
  { k: "nama_wali", l: "Nama wali (jika ada)" },
  { k: "hp_ortu", l: "HP orang tua", inputMode: "tel" },
  { grup: "Bantuan dan registrasi" },
  { k: "penerima_kip", l: "Penerima KIP/PIP", type: "bool" },
  { k: "no_kip", l: "Nomor KIP" },
  { k: "status_dtsen", l: "Status DTSEN", opts: ["Terdaftar DTSEN", "Tidak terdaftar", "Belum dicek"] },
  { k: "jenis_pendaftaran", l: "Jenis pendaftaran", opts: ["Siswa baru", "Pindahan"] },
  { k: "tgl_masuk", l: "Tanggal masuk", type: "date" },
  { k: "tgl_keluar", l: "Tanggal keluar", type: "date" },
  { k: "alasan_keluar", l: "Alasan keluar", opts: ["Mutasi", "Lulus", "Dikeluarkan", "Mengundurkan diri", "Meninggal", "Hilang"] },
];

export const SEKOLAH_FIELDS = [
  { grup: "Identitas" },
  { k: "nama", l: "Nama sekolah", req: true },
  { k: "npsn", l: "NPSN", ph: "8 digit", inputMode: "numeric" },
  { k: "status", l: "Status", opts: ["Swasta", "Negeri"] },
  { k: "yayasan", l: "Yayasan / lembaga" },
  { k: "kepala_sekolah", l: "Kepala sekolah" },
  { k: "kurikulum", l: "Kurikulum", opts: ["Kurikulum Merdeka"] },
  { grup: "Legalitas" },
  { k: "sk_pendirian", l: "Nomor SK pendirian" },
  { k: "tgl_sk_pendirian", l: "Tanggal SK pendirian", type: "date" },
  { k: "sk_izin", l: "Nomor SK izin operasional" },
  { k: "tgl_sk_izin", l: "Tanggal SK izin operasional", type: "date" },
  { grup: "Alamat dan lokasi" },
  { k: "alamat", l: "Jalan", wide: true },
  { k: "rt_rw", l: "RT/RW" },
  { k: "desa", l: "Desa / kelurahan" },
  { k: "kecamatan", l: "Kecamatan" },
  { k: "kabupaten", l: "Kabupaten / kota" },
  { k: "provinsi", l: "Provinsi" },
  { k: "kode_pos", l: "Kode pos" },
  { k: "lintang", l: "Lintang", ph: "contoh -7.99", type: "num" },
  { k: "bujur", l: "Bujur", ph: "contoh 112.61", type: "num" },
  { grup: "Kontak dan utilitas" },
  { k: "telepon", l: "Telepon" },
  { k: "email", l: "Email", type: "email" },
  { k: "website", l: "Website" },
  { k: "daya_listrik", l: "Daya listrik" },
  { k: "akses_internet", l: "Akses internet" },
];

export function formValues(fields, fd) {
  const out = {};
  for (const f of fields) {
    if (!f.k) continue;
    if (f.type === "bool") { out[f.k] = fd.get(f.k) === "on"; continue; }
    const v = (fd.get(f.k) ?? "").toString().trim();
    out[f.k] = v === "" ? null : v;
  }
  return out;
}
