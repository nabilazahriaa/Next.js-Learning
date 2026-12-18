import Link from "next/link";
import Button from "@/component/product/Button1";
import ProductCard from "@/component/product/ProductCard";
import { getProducts, PRODUCT_CATEGORIES } from "@/lib/product";

export default async function Landing() {
  const products = await getProducts();
  const featuredProducts = products.slice(0, 5);

  const values = [
      { id: 1, title: "Apa itu TokoKu?", text: "Katalog yang menyediakan berbagai produk kecantikan dengan beragam kategori." },
      { id: 2, title:  "Sederhana", text: "Katalog mudah digunakan dan dijelajahi."},
      { id:3, title: "terpercaya", text: "Halaman sederhana, aman, dan terpercaya."},
      { id: 4, title: "Cepat", text: "Halaman dimuat ringan dan responsif."},
      { id: 5, title: "Berkualitas", text: "Hanya menyediakan barang yang aman dan berkualitas."},
      { id: 6, title: "Terjangkau", text: "Barang dengan harga yang terjankau dan ramah di kantong."}
  ];

  return(
    <>
      <section className="flex mt-5 px-4 py-6 justify-between items-center">
        <div className="flex-col justify-start">
          <h1 className="text-6xl font-bold font-['Outfit']">Selamat Datang!</h1><br />
          <p className="text-2xl font-medium font-['Outfit'] text-stone-600">Kini hadir halaman resmi kami, 
            <br/>beli barang kecantikanmu kini lebih mudah!
            <br/>Hanya dengan satu tombol saja.  
          </p>

          <div className="flex gap-6">
            <Link href="#" className="inline-flex justify-center shadow-md items-center rounded-full mt-6 h-10 w-33 bg-primary text-canvas font-['Outfit'] hover:bg-green-800">
              Produk Kami
            </Link>

            <Button>Kenapa kami</Button>
          </div> 
        </div>

          <div>
            <img src="https://res.cloudinary.com/f1hau23s/image/upload/f_auto/q_auto/download.png" alt="Landing Image" className="rounded-2xl h-90" />
            <p className="text-ink font-['Outfit'] font-medium text-2xl">Optimalize your beauty,</p>
            <p className="text-primary font-['Outfit'] font-bold text-4xl">Right Now!</p>
          </div>
      </section>

      <br /><br />

      <div className="flex-col justify-start">
        <h1 className="text-3xl font-bold text-ink font-['Outfit']">Cari berdasarkan Kategori</h1>

        <div className="inline-flex gap-4">
          {Object.entries(PRODUCT_CATEGORIES).map(([key, value]) => (
            <Button key={key} href={`/product?category=${key}`}>
              {value.label}
            </Button>
          ))}
        </div>
      </div>

      <br /><br />

      <div className="flex-col justify-start">
        <h1 className="text-3xl font-bold text-ink font-['Outfit']">Produk Pilihan Minggu Ini</h1><br />

        <div className="flex flex-wrap gap-4">
            {featuredProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </div>

      <br />
      <div className="flex-col justify-start">
        <h1 className="text-3xl font-bold text-ink font-['Outfit']">Kenapa harus belanja disini?</h1><br />

        <div className="mt-4 grid gap-4 md:grid-cols-3">
            {values.map((v) => (
                <div key={v.id} className="rounded-3xl bg-white p-5 shadow-sm">
                    <h3 className="text-medium">{v.title}</h3>
                    <p className="mt-2 text-sm text-stone-500">{v.text}</p>
                </div>
            ))}            
        </div>
      </div>

      <br />
      <div className="flex justify-center flex-col items-center rounded-4xl bg-green-800 border border-hell h-80 w-full mt-15">
        <h1 className="text-5xl text-canvas font-['Outfit'] font-bold text-center">Belanja Sekarang :v</h1>
        <p className="text-2xl text-yellow-400 font-['Outfit'] font-medium">Diskon Pembelian Pertama!</p>
        
        <Link 
            href="#" 
            className="
                inline-flex 
                justify-center 
                items-center 
                border 
                border-canvas 
                rounded-full 
                mt-6 h-15 w-40 
                bg-accent 
                text-ink
                font-bold 
                font-['Outfit'] 
                hover:bg-yellow-400">
              Ambil Diskon
            </Link>
      </div>
    </>
  );
}