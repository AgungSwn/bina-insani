"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { q, log } from "@/lib/db";
import { COOKIE, tokenFor } from "@/lib/auth";
import { PTK_FIELDS, PD_FIELDS, SEKOLAH_FIELDS, formValues } from "@/lib/fields";

export async function login(_prev, fd) {
  const pw = (fd.get("password") || "").toString();
  if (!process.env.APP_PASSWORD || pw !== process.env.APP_PASSWORD) return { error: "Kata sandi salah." };
  (await cookies()).set(COOKIE, await tokenFor(pw), { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 30 });
  redirect("/dashboard");
}

export async function logout() {
  (await cookies()).delete(COOKIE);
  redirect("/login");
}

async function simpan(tabel, fields, id, fd) {
  const v = formValues(fields, fd);
  const keys = Object.keys(v);
  if (id && id !== "baru") {
    await q(`UPDATE ${tabel} SET ${keys.map((k, i) => `${k}=$${i + 1}`).join(", ")} WHERE id=$${keys.length + 1}`, [...keys.map((k) => v[k]), id]);
    await log("ubah", tabel, Number(id), v.nama);
    return Number(id);
  }
  const [row] = await q(`INSERT INTO ${tabel} (${keys.join(",")}) VALUES (${keys.map((_, i) => `$${i + 1}`).join(",")}) RETURNING id`, keys.map((k) => v[k]));
  await log("tambah", tabel, row.id, v.nama);
  return row.id;
}

export async function simpanPtk(fd) {
  const id = fd.get("id");
  await simpan("ptk", PTK_FIELDS, id, fd);
  revalidatePath("/", "layout");
  redirect("/ptk?ok=1");
}
export async function simpanPd(fd) {
  const id = fd.get("id");
  const newId = await simpan("peserta_didik", PD_FIELDS, id, fd);
  const rombel = fd.get("rombel_id");
  if (rombel !== null) {
    await q("DELETE FROM anggota_rombel WHERE pd_id=$1 AND rombel_id IN (SELECT r.id FROM rombel r JOIN semester s ON s.id=r.semester_id AND s.aktif)", [newId]);
    if (rombel) await q("INSERT INTO anggota_rombel (rombel_id, pd_id) VALUES ($1,$2) ON CONFLICT DO NOTHING", [rombel, newId]);
  }
  revalidatePath("/", "layout");
  redirect("/siswa?ok=1");
}
export async function simpanSekolah(fd) {
  const v = formValues(SEKOLAH_FIELDS, fd);
  const keys = Object.keys(v);
  await q(`UPDATE sekolah SET ${keys.map((k, i) => `${k}=$${i + 1}`).join(", ")}, updated_at=now() WHERE id=1`, keys.map((k) => v[k]));
  await log("ubah", "sekolah", 1, "Identitas sekolah");
  revalidatePath("/", "layout");
  redirect("/sekolah?ok=1");
}
export async function nonaktifkan(fd) {
  const tabel = fd.get("tabel") === "ptk" ? "ptk" : "peserta_didik";
  await q(`UPDATE ${tabel} SET aktif=false WHERE id=$1`, [fd.get("id")]);
  await log("nonaktif", tabel, Number(fd.get("id")));
  revalidatePath("/", "layout");
  redirect(tabel === "ptk" ? "/ptk" : "/siswa");
}

export async function tambahRombel(fd) {
  const [s] = await q("SELECT id FROM semester WHERE aktif");
  await q("INSERT INTO rombel (semester_id,nama,tingkat,wali_kelas_id,ruang) VALUES ($1,$2,$3,$4,$5)", [s.id, fd.get("nama"), fd.get("tingkat"), fd.get("wali") || null, fd.get("ruang") || null]);
  await log("tambah", "rombel", null, fd.get("nama"));
  revalidatePath("/", "layout");
}
export async function ubahRombel(fd) {
  await q("UPDATE rombel SET wali_kelas_id=$1, ruang=$2 WHERE id=$3", [fd.get("wali") || null, fd.get("ruang") || null, fd.get("id")]);
  revalidatePath("/", "layout");
}
export async function tambahMapel(fd) {
  await q("INSERT INTO pembelajaran (rombel_id,mapel,ptk_id,jam_per_minggu) VALUES ($1,$2,$3,$4)", [fd.get("rombel_id"), fd.get("mapel"), fd.get("ptk") || null, fd.get("jam") || null]);
  revalidatePath("/", "layout");
}
export async function hapusMapel(fd) {
  await q("DELETE FROM pembelajaran WHERE id=$1", [fd.get("id")]);
  revalidatePath("/", "layout");
}
export async function tambahSarpras(fd) {
  const n = (k) => (fd.get(k) ? Number(fd.get(k)) : null);
  const p = n("panjang"), l = n("lebar");
  const luas = n("luas") ?? (p && l ? p * l : null);
  await q("INSERT INTO sarpras (kategori,nama,kepemilikan,panjang,lebar,luas,jumlah,kondisi,keterangan) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)",
    [fd.get("kategori"), fd.get("nama"), fd.get("kepemilikan") || null, p, l, luas, n("jumlah") ?? 1, fd.get("kondisi") || null, fd.get("keterangan") || null]);
  await log("tambah", "sarpras", null, fd.get("nama"));
  revalidatePath("/", "layout");
}
export async function hapusSarpras(fd) {
  await q("DELETE FROM sarpras WHERE id=$1", [fd.get("id")]);
  revalidatePath("/", "layout");
}
export async function setStatusSemester(fd) {
  await q("UPDATE semester SET status=$1, tgl_sinkron = CASE WHEN $1='tersinkron' THEN CURRENT_DATE ELSE tgl_sinkron END WHERE aktif", [fd.get("status")]);
  await log("status semester", "semester", null, fd.get("status"));
  revalidatePath("/", "layout");
}
