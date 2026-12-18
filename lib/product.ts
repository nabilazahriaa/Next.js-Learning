import { api } from "./api";
import type { Product } from "@/types/product";

export async function getProducts(q: string = "") {
  const res = await api.get<{ products: Product[] }>("/products/category/beauty");
  const all = res.data.products;

  const keyword = q.toLowerCase();
  if (!keyword) return all;

  return all.filter((p) => p.title.toLowerCase().includes(keyword));
}

export async function getProduct(id: string) {
  try {
    const res = await api.get<Product>(`/products/${id}`);
    return res.data;
  } catch {
    return null;
  }
}