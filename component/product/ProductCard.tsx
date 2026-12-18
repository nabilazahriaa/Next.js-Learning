import type { Product } from "@/types/product";
import Link from "next/link";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="block w-56 shrink-0 mb-4 rounded-3xl bg-white p-3 shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="h-50 w-50 overflow-hidden rounded-2xl bg-stone-100">
        {product.thumbnail ? (
          <img
            src={product.thumbnail}
            alt={product.title}
            className="h-full w-full object-contain p-4"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-xs text-stone-500">
            Gambar tidak tersedia
          </div>
        )}
      </div>

      <div>
        <h3 className="line-clamp-1 text-sm font-medium">{product.title}</h3>
        <p className="text-xs text-stone-500">{product.category}</p>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-lg font-semibold">
          {product.price === null ? "Harga tidak tersedia" : `$${product.price}`}
        </span>
        <span className="text-xs text-stone-500">
          {product.stock === undefined
            ? "Stok tidak tersedia"
            : product.stock > 0
              ? "In stock"
              : "Out of stock"}
        </span>
      </div>
    </Link>
  );
}