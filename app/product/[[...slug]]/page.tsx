type DetailProductPageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

const getProduct = async () => {
  const res = await fetch("https://fakestoreapi.com/products", { cache: "no-store" });
  
  if(!res.ok) {
    throw new Error("Failed to fetch product");
  }

  return res.json();
}

export default async function DetailProductPage({
  params,
}: DetailProductPageProps) {
  const { slug = [] } = await params;
  const products = await getProduct();
  console.log("products: ", products);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold">Detail Product {slug?.join(" / ") || "Semua Produk"}</h1>
      <div className="grid grid-cols-4 gap-5">
      {products.length > 0 ? (
        products.map((product: any) => (
          <div key={product.id} className="border border-gray-200 rounded-lg p-4 mb-4 w-80">
            <p>Nama: {product.title}</p>
            <p>Harga: {product.price}</p>
            <img src={product.image} alt={product.title} className="w-20 h-20" />
            <p>Rating: {product.rating.rate} ({product.rating.count})</p>
            <p>Deskripsi: {product.description}</p>
          </div>
        ))
      ) : (
        <p>Data tidak ditemukan</p>
      )}
      </div>
    </div>
  );
}