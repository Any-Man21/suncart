import products from "@/data/products.json";
import Image from "next/image";

// We make this an async component to handle the params Promise
export default async function ProductDetailPage({ params }) {
  // Await the params to get the id
  const { id } = await params;

  // Convert id to a number, as our JSON 'id' field is a number
  const productId = parseInt(id);

  // Find the product
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-10">
        <h1 className="text-2xl font-bold">Product not found.</h1>
        <p className="text-gray-400 mt-2">
          The product you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16 px-4 md:px-12 flex flex-col items-center">
      <div className="grid md:grid-cols-2 gap-12 max-w-5xl w-full bg-neutral/5 p-8 rounded-3xl border border-white/5">
        {/* Product Image */}
        <div className="relative h-96 w-full">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="rounded-2xl object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col justify-center">
          <span className="text-sun-gold font-bold tracking-widest uppercase text-sm">
            {product.category}
          </span>
          <h1 className="text-4xl font-bold my-4">{product.name}</h1>
          <p className="text-gray-400 mb-6">{product.description}</p>
          <div className="flex items-center gap-4 mb-8">
            <span className="text-3xl font-bold text-sun-gold">
              ${product.price}
            </span>
            <span className="bg-white/10 px-3 py-1 rounded-full text-sm">
              ⭐ {product.rating}
            </span>
          </div>
          <button className="btn bg-sun-gold text-black w-full text-lg font-bold hover:bg-yellow-600 border-none">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
