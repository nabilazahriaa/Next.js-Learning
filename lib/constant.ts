export const PAGE_SIZE = 8; //2 baris * 4 kolom

export const CATEGORIES = ["beauty", "skin-care", "fragrances"];

export const PRICE_RANGES  =  [
    { key: "under-10", label: "di bawah $10", min: 0, max: 10},
    { key: "10-25", label: "$10-$25", min: 10, max: 25},
    { key: "25-50", label: "$25-$50", min: 25, max: 50},
    { key: "over-25", label: "di atas $25", min: 50, max: Infinity}
]

export const SORT_OPTIONS = [
    { value: "featured", label: "Unggulan" },
    { value: "price-asc", label: "Harga Terendah" },
    { value: "price-desc", label: "Harga Terendah"},
    { value: "name-asc", label: "Nama A-Z"}
]