import "./globals.css";
import "./fix.css";
import "./tema.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], display: "swap", variable: "--font-poppins" });

export const metadata = {
  title: "SD Bina Insani · Buku Induk Digital",
  description: "Aplikasi data sekolah dan persiapan Dapodik SD Bina Insani Malang",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/logo.png", apple: "/logo.png" },
};
export const viewport = { themeColor: "#7B5E57", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={poppins.variable} data-tema="cokelat" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "try{var t=localStorage.getItem('bi_tema');if(t)document.documentElement.dataset.tema=t}catch(e){}" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
