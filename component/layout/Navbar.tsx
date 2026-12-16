import Link from "next/link";

export default function Navbar() {
    return(
        <header className="sticky mb-6 top-0 inset-x-0 z-10 bg-white/70 backdrop-blur">
            <nav className="flex justify-between items-center mx-auto max-w-5xl px-5 py-4">
                {/* anak 1: logo */}
                <Link href="/" className="text-xl font-bold text-green-900 font-['Outfit']">
                    TokoKu
                </Link>

                {/* anak 2: tiga link (div pembungkus gap-2 dihapus) */}
                <div className="flex items-center justify-center gap-6">
                    <Link href="/"
                        className="inline-flex items-center text-sm text-primary underline hover:text-black active:text-black font-['Outfit']">
                        Beranda
                    </Link>

                    <Link href="/product"
                        className="inline-flex items-center text-sm text-primary underline hover:text-black active:text-black font-['Outfit']">
                        Product
                    </Link>

                    <Link href="/about"
                        className="inline-flex items-center text-sm text-primary underline hover:text-black active:text-black font-['Outfit']">
                        About
                    </Link>
                </div>

                {/* anak 3: tombol, sekarang sejajar dengan logo dan link */}
                <Link
                    href="#"
                    className="inline-flex h-11 items-center rounded-full bg-light px-6 text-sm text-canvas shadow-sm hover:bg-primary font-['Outfit']">
                    Belanja
                </Link>
            </nav>
        </header>
    );
}