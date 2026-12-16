import { api } from "./api";
import type { Product } from "@/types/product";

export async function getProducts() {
    const res = await api.get<{ products: Product[] }> ("/products/category/beauty");
    return res.data.products;
}

export async function getProduct(id: string) {
    try {
        const res = await api.get<Product> (`/products/${id}`);
        return res.data;
    } catch {
        return null;
    }
}