import LoginForm from "./form";
export const metadata = { title: "Masuk · SD Bina Insani" };
export default function Page() {
  return (
    <div className="login">
      <div className="foto">
        <div>
          <span className="badge" style={{ background: "var(--oranye)", color: "#fff" }}>Lembaga Pendidikan Bina Insani</span>
          <h1 style={{ marginTop: 10 }}>Buku Induk Digital<br />SD Bina Insani</h1>
          <p style={{ opacity: .9, margin: 0 }}>Data sekolah, guru, dan siswa siap Dapodik dan akreditasi.</p>
        </div>
      </div>
      <div className="panel"><LoginForm /></div>
    </div>
  );
}
