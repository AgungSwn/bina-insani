import { Sidebar, TabBar } from "@/components/Nav";
import { q } from "@/lib/db";
import { logout } from "@/app/actions";
import TemaPicker from "@/components/Tema";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }) {
  const [s] = await q("SELECT * FROM semester WHERE aktif LIMIT 1");
  const warna = { draf: "warn", final: "ok", tersinkron: "biru" }[s?.status] || "";
  return (
    <div className="shell">
      <Sidebar />
      <div className="main">
        <header className="topbar">
          <div className="mobile-brand"><img src="/logo.png" alt="" /><b>SD Bina Insani</b></div>
          <div className="sem desk">
            <span className="muted small">Semester aktif</span>
            <b>{s ? `${s.tahun_ajaran} ${s.periode}` : "-"}</b>
            <span className={`badge ${warna}`}>{s?.status}</span>
          </div>
          <div className="row" style={{ flexWrap: "nowrap" }}>
            <TemaPicker />
            <span className="badge desk ungu">Dapodik 2027.b</span>
            <form action={logout}><button className="btn kecil sek">Keluar</button></form>
          </div>
        </header>
        <div className="content">{children}</div>
      </div>
      <TabBar />
    </div>
  );
}
