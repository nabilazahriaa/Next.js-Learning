import { title } from "process";

export const metadata = { title: "About"};

const values = [
      { id: 1, title: "Apa itu TokoKu?", text: "Katalog yang menyediakan berbagai produk kecantikan dengan beragam kategori." },
      { id: 2, title:  "Sederhana", text: "Katalog mudah digunakan dan dijelajahi."},
      { id:3, title: "terpercaya", text: "Halaman sederhana, aman, dan terpercaya."},
      { id: 4, title: "Cepat", text: "Halaman dimuat ringan dan responsif."},
      { id: 5, title: "Berkualitas", text: "Hanya menyediakan barang yang aman dan berkualitas."},
      { id: 6, title: "Terjangkau", text: "Barang dengan harga yang terjankau dan ramah di kantong."}
  ];

export default function About() {
    return(
        <div>
            <h1 className="text-4xl font-bold text-green-900 font-['Outfit'] ">Tentang Tokoku</h1>
            <p className="mt-7 font-2xl font-medium max-w-md text-ink font-['Outfit']"> 
                TokoKu adalah project sederhana yang dibangun secara sederna dan sebagai praktik pembelajaran belajar next.js:
                Katalog sederhana menggunakan produk APi.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
                {values.map((v) => (
                    <div key={v.id} className="rounded-3xl bg-white p-5 shadow-sm">
                        <h3 className="text-medium">{v.title}</h3>
                        <p className="mt-2 text-sm text-stone-500">{v.text}</p>
                    </div>
                ))}            
            </div>
        </div>
    );
}