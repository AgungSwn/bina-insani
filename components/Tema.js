"use client";
import { useEffect, useState } from "react";

export const TEMA = [
  { k: "cokelat", l: "Cokelat Gedung", c: "#7B5E57" },
  { k: "ungu", l: "Ungu Logo", c: "#6E4A8E" },
  { k: "oranye", l: "Oranye Logo", c: "#C2671C" },
  { k: "biru", l: "Biru Buku", c: "#1F6F95" },
];

export default function TemaPicker() {
  const [t, setT] = useState("cokelat");
  useEffect(() => { setT(document.documentElement.dataset.tema || "cokelat"); }, []);
  const pilih = (k) => {
    setT(k);
    document.documentElement.dataset.tema = k;
    try { localStorage.setItem("bi_tema", k); } catch {}
  };
  return (
    <div className="tema" role="group" aria-label="Pilih warna aplikasi">
      <span className="lbl">🎨<span className="t"> Pilih warna</span></span>
      {TEMA.map((x) => (
        <button key={x.k} type="button" title={x.l} aria-label={x.l} className={t === x.k ? "on" : ""} style={{ background: x.c }} onClick={() => pilih(x.k)} />
      ))}
    </div>
  );
}
