import { getProducts } from "@/lib/product";
import ProductCard from "@/component/product/ProductCard";

export default async function productPage() {
    const products = await getProducts();

    console.log(products.length, products);

    return(
        <div>
            <div className="flex flex-wrap gap-4">
                {products.map((p) => (
                    <ProductCard key={p.id} product={p} />
                ))}
            </div>
        </div>
    );
}