"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const MENU = [
  { href: "/dashboard", l: "Dashboard", i: "🏠" },
  { sep: "Data Dapodik" },
  { href: "/sekolah", l: "Identitas Sekolah", i: "🏫" },
  { href: "/ptk", l: "Guru & Tendik (PTK)", i: "👩‍🏫" },
  { href: "/siswa", l: "Peserta Didik", i: "🎒" },
  { href: "/rombel", l: "Rombel & Pembelajaran", i: "📚" },
  { href: "/sarpras", l: "Sarana Prasarana", i: "🏗️" },
  { sep: "Pemutakhiran" },
  { href: "/validasi", l: "Validasi & Ekspor", i: "✅" },
];
const TAB = [
  { href: "/dashboard", l: "Beranda", i: "🏠" },
  { href: "/siswa", l: "Siswa", i: "🎒" },
  { href: "/ptk", l: "Guru", i: "👩‍🏫" },
  { href: "/validasi", l: "Validasi", i: "✅" },
  { href: "/lainnya", l: "Lainnya", i: "☰" },
];

export function Sidebar() {
  const p = usePathname();
  return (
    <aside className="sidebar">
      <div className="brand">
        <img src="/logo.png" alt="Logo Bina Insani" />
        <div><b>SD Bina Insani</b><span>Buku Induk Digital · Malang</span></div>
      </div>
      <nav className="nav">
        {MENU.map((m, i) => m.sep ? <div key={i} className="sep">{m.sep}</div> :
          <Link key={m.href} href={m.href} className={p.startsWith(m.href) ? "on" : ""}><span>{m.i}</span>{m.l}</Link>)}
      </nav>
      <div className="ornamen" aria-hidden />
    </aside>
  );
}

export function TabBar() {
  const p = usePathname();
  const lain = ["/sekolah", "/rombel", "/sarpras", "/lainnya"].some((x) => p.startsWith(x));
  return (
    <nav className="tabbar">
      {TAB.map((t) => {
        const on = t.href === "/lainnya" ? lain : p.startsWith(t.href);
        return <Link key={t.href} href={t.href} className={on ? "on" : ""}><span className="i">{t.i}</span>{t.l}</Link>;
      })}
    </nav>
  );
}
