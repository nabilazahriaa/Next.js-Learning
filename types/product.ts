export type Product = {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number | null;
    stock?: number;
    brand?: string;
    thumbnail: string | null;
}