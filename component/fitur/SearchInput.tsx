"use client";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";

export default function SearchInput() {
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();

    const handleSearch = useDebouncedCallback((term: string) => {
        const params = new URLSearchParams(searchParams);

        if (term) {
            params.set("q", term);
        } else {
            params.delete("q");
        }
        params.delete("page");

        replace(`${pathname}?${params.toString()}`);
    }, 400);

    return(
        <input 
            type="search" 
            placeholder="Cari Produk"
            defaultValue={searchParams.get("q") ?? ""}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full rounded-full border border-ink/20 bg-white py-2 pl-11 pr-5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"/>
    );
}