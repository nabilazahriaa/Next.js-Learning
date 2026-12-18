import { getProducts, PRODUCT_CATEGORIES } from "@/lib/product";
import ProductCard from "@/component/product/ProductCard";
import Button from "@/component/product/Button1";
import SearchInput from "@/component/fitur/SearchInput";

export default async function productPage({
    searchParams, 
}: { 
    searchParams: Promise<{q?: string | string[]; category?: string | string[] }>;
}) {
    const { q, category } = await searchParams;
    const keyword = typeof q === "string" ? q : q?.[0] ?? "";
    const selectedCategory = typeof category === "string" ? category : "";
    const products = await getProducts(keyword, selectedCategory);
    const categoryHref = (value: string) => {
        const params = new URLSearchParams();
        if (keyword) params.set("q", keyword);
        if (value) params.set("category", value);
        const query = params.toString();
        return query ? `/product?${query}` : "/product";
    };

    return(
        <div>
            <h1 className="text-4xl mt-5 mb-10 font-['Outfit'] font-bold text-green-900">Cari Produk Favoritmu Disini!</h1>

            <div className="relative mb-10 max-w-md">
                <svg
                    className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-ink/50"
                    viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-3.5-3.5" />
                </svg>

                <div className="mt-6">
                    <SearchInput />
                </div>


            </div>

            <div className="flex-col mb-15 justify-start">
                <h1 className="text-3xl font-bold text-ink font-['Outfit']">Cari berdasarkan Kategori</h1>

                <div className="inline-flex gap-4">
                <Button href={categoryHref("")}>Semua</Button>
                {Object.entries(PRODUCT_CATEGORIES).map(([key, value]) => (
                    <Button key={key} href={categoryHref(key)}>
                        {value.label}
                    </Button>
                ))}
                </div>
            </div>

            <div className="flex flex-wrap gap-4">
                {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}