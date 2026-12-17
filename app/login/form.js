"use client";
import { useActionState } from "react";
import { login } from "@/app/actions";
import TemaPicker from "@/components/Tema";
export default function LoginForm() {
  const [st, act, pending] = useActionState(login, null);
  return (
    <form action={act}>
      <img src="/logo.png" alt="" style={{ width: 72 }} />
      <div><h2>Masuk</h2><p className="muted small" style={{ margin: 0 }}>Khusus operator, kepala sekolah, dan admin yayasan.</p></div>
      <label className="f">Kata sandi<input type="password" name="password" required autoFocus /></label>
      {st?.error && <div className="err-txt">{st.error}</div>}
      <button className="btn" disabled={pending}>{pending ? "Memeriksa…" : "Masuk"}</button>
      <div className="tema-login"><TemaPicker /></div>
    </form>
  );
}
