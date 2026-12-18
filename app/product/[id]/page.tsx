import Link from "next/link";
import { getProduct } from "@/lib/product";
import { notFound } from "next/navigation";

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = await getProduct(id);
    if (!product) notFound();

    return(
        <div>
            <Link href="/product" className="text-sm text-stone-500 hover:text-ink">
                Kembali
            </Link>

            <div className="mt-6 grid gap-8 md:grid-cols-2">
                <div className="aspect-square overflow-hidden rounded-3xl bg-white p-6 shadow-sm">
                    {product.thumbnail ? (
                        <img src={product.thumbnail} alt={product.title} className="h-full w-full object-contain" />
                    ) : (
                        <div className="flex h-full items-center justify-center text-sm text-stone-500">
                            Gambar tidak tersedia
                        </div>
                    )}
                </div>
 
                <div>
                    <p className="text-sm text-stone-500">{product.category}</p>
                    <h1 className="mt-1 text-4xl font-light">{product.title}</h1>
                    <p className="mt-4 text-stone-600">{product.description}</p>
                    <p className="mt-6 text-sm text-stone-500">
                        {product.price === null ? "Harga tidak tersedia" : `$${product.price}`}
                    </p>
                    <p className="mt-1 text-sm text-stone-500">
                        {product.stock === undefined
                            ? "Stok tidak tersedia"
                            : product.stock > 0
                                ? `Stok: ${product.stock}`
                                : "Out Of Stock"}
                    </p>
                </div>

                <button 
                    disabled
                    className="mt-6 w-full rounded-full bg-ink px-6 py-3 text-sm text-white disabled:cursor-not-allowed disabled:opacity-40">
                    Beli (segera hadir)
                </button>
            </div>
        </div>
    );
}