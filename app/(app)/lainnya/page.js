import Link from "next/link";
import { logout } from "@/app/actions";
const M = [
  ["/dashboard?v=operator", "📊", "Dashboard Operator"], ["/dashboard?v=kepsek", "🎓", "Dashboard Kepala Sekolah"], ["/dashboard?v=ringkas", "📱", "Dashboard Ringkas"],
  ["/sekolah", "🏫", "Identitas Sekolah"], ["/rombel", "📚", "Rombel & Pembelajaran"], ["/sarpras", "🏗️", "Sarana Prasarana"], ["/validasi", "✅", "Validasi & Ekspor"],
];
export default function Page() {
  return (
    <>
      <h1>Menu lainnya</h1>
      <div className="list-m" style={{ display: "block" }}>
        {M.map(([h, i, l]) => <Link key={h} href={h} className="mitem"><span>{i} &nbsp;{l}</span><span>›</span></Link>)}
      </div>
      <form action={logout} style={{ marginTop: 16 }}><button className="btn sek" style={{ width: "100%" }}>Keluar</button></form>
    </>
  );
}
