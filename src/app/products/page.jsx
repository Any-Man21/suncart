import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import products from "@/data/products.json";

export default function ProductsPage() {
  return (
    <div className="min-h-screen flex flex-col justify-between">
      <main className="py-12 px-4 md:px-12">
        <div className="mb-10 text-center sm:text-left">
          <h1 className="text-4xl font-bold mb-2">Summer Marketplace</h1>
          <p className="text-gray-400">
            Browse through our curated catalog of summer essentials.
          </p>
        </div>

        {/* 12-Product Responsive Layout Display Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
