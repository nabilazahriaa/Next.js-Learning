import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/component/layout/Navbar";
import Footer from "@/component/layout/Footer";

export const metadata: Metadata = {
  title: "TokoKu",
  description: "Katalog produk sederhana dengan next js",
};

export default function RootLayout({
  children,
}: Readonly <{ children: React.ReactNode}>) {
  return(
    <html lang="id">
    <body className="flex min-h-screen flex-col bg-stone-100 text-stone-900">
      <Navbar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py10">
          {children}
        </main>
      <Footer />
    </body>
    </html>
  );
}