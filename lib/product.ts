import axios from "axios";
import { api } from "./api";
import type { Product } from "@/types/product";

type MakeupApiProduct = {
  id: number;
  name: string;
  description: string | null;
  product_type: string;
  price: string | null;
  brand: string | null;
  image_link: string | null;
  api_featured_image: string | null;
};

export const PRODUCT_CATEGORIES = {
  face: { label: "Face", types: ["foundation"] },
  eye: { label: "Eye", types: ["eyeliner", "eyeshadow", "mascara"] },
  lip: { label: "Lip", types: ["lip_liner", "lipstick"] },
  eyebrow: { label: "Eyebrow", types: ["eyebrow"] },
  cheeks: { label: "Cheeks", types: ["blush", "bronzer"] },
  nails: { label: "Nails", types: ["nail_polish"] },
} as const;

function toProduct(product: MakeupApiProduct): Product {
  const parsedPrice =
    product.price === null || product.price.trim() === ""
      ? null
      : Number(product.price);
  const image = product.image_link || product.api_featured_image;

  return {
    id: product.id,
    title: product.name,
    description: product.description ?? "",
    category: product.product_type.replaceAll("_", " "),
    price:
      parsedPrice !== null && Number.isFinite(parsedPrice)
        ? parsedPrice
        : null,
    brand: product.brand ?? undefined,
    thumbnail: image
      ? image.startsWith("//")
        ? `https:${image}`
        : image
      : null,
  };
}

export async function getProducts(q = "", category = "") {
  const res = await api.get<MakeupApiProduct[]>("/products.json");
  const keyword = q.trim().toLowerCase();
  const selectedCategory = Object.entries(PRODUCT_CATEGORIES).find(
    ([key]) => key === category,
  )?.[1];

  return res.data.map(toProduct).filter((product) => {
    const matchesKeyword = product.title.toLowerCase().includes(keyword);
    const productType = product.category.replaceAll(" ", "_");
    const matchesCategory =
      !category ||
      (selectedCategory !== undefined &&
        selectedCategory.types.some((type) => type === productType));

    return matchesKeyword && matchesCategory;
  });
}

export async function getProduct(id: string) {
  try {
    const res = await api.get<MakeupApiProduct>(`/products/${id}.json`);
    return toProduct(res.data);
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      return null;
    }

    throw error;
  }
}
