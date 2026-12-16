import Link from "next/link";

export default function Navbar() {
    return(
        <header>
            <nav className="flex mx-auto max-w-6xl items-center justify-between px-6 py-4">
                <Link href="/" className="text-xl font-bold">
                    TokoKu
                </Link>

                <div className="flex items-center justify-start gap-2">
                    <Link href="/" 
                        className="
                        inline-flex
                        h-11 px-6
                        items-center 
                        bg-white 
                        rounded-full 
                        shadow-sm 
                        text-sm 
                        text-stone-500
                        transition-colors 
                        hover:bg-ink
                        hover:text-white hover:shadow-md">Beranda
                    </Link>

                    <Link href="/product" 
                        className="
                        inline-flex
                        h-11 px-6
                        items-center 
                        bg-white 
                        rounded-full 
                        shadow-sm 
                        text-sm 
                        text-stone-500 
                        transition-colors
                        hover:bg-black
                        hover:text-white hover:shadow-md">Product
                    </Link>

                    <Link href="/about" 
                        className="
                        inline-flex
                        h-11 px-6
                        items-center 
                        bg-white 
                        rounded-full 
                        shadow-sm 
                        text-sm 
                        text-stone-500 
                        transition-colors
                        hover:bg-black
                        hover:text-white hover:shadow-md">About
                    </Link>
                </div>
            </nav>
        </header>
    );
}