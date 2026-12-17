import Link from "next/link";
export function Cari({ q, placeholder, tambah }) {
  return (
    <form className="row" style={{ marginBottom: 14 }}>
      <input className="search" name="q" defaultValue={q || ""} placeholder={placeholder} />
      <button className="btn sek">Cari</button>
      {tambah && <Link href={tambah} className="btn or">+ Tambah</Link>}
    </form>
  );
}
