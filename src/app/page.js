import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import SummerTips from "@/components/SummerTips";
import { products } from "@/data/products";// Default import matches the export above
import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

export default function Home() {
  // Pull the first 3 items from your inventory array to match the image grid
  const popularProducts = products.slice(0, 3);

  return (
    <main className="bg-sun-black min-h-screen space-y-4 pb-12">
      {/* 1. CINEMATIC HERO SECTION */}
      <Hero />
      
      {/* 2. POPULAR PRODUCTS GRID SECTION */}
      <section className="w-full max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8">
        {/* Header aligned with clean spacing rules */}
        <div className="flex items-center justify-between mb-8 border-b border-white/[0.03] pb-4">
          <h2 className="font-serif text-lg md:text-xl tracking-[0.2em] text-white uppercase font-medium">
            Popular Products
          </h2>
          <Link 
            href="/products" 
            className="group flex items-center gap-1.5 text-sun-gold hover:text-white transition font-sans text-xs font-bold tracking-widest uppercase"
          >
            View All 
            <FiArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* 3-Column Responsive Framework Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 3. COMBINED SIDE-BY-SIDE SUMMER TIPS & BRAND MTRX */}
      <SummerTips />
      
    </main>
    
  );
}