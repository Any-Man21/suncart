"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiShoppingCart } from "react-icons/fi";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductDetailPage({ params }) {
  const { id } = use(params);
  const { addToCart } = useCart();

  const product = products.find((p) => p.id.toString() === id.toString());

  // Product Not Found
  if (!product) {
    return (
      <section className="flex flex-col items-center justify-center p-20 text-center">
        <h1 className="text-4xl font-serif mb-4">PIECE NOT LOCATED</h1>
        <p className="text-neutral-500 mb-8">
          The item profile could not be verified.
        </p>
        <Link
          href="/products"
          className="border border-neutral-700 px-6 py-3 rounded-lg hover:bg-neutral-900 transition"
        >
          ← BACK TO COLLECTION
        </Link>
      </section>
    );
  }

  return (
    // REMOVED <main>. Using <div> instead.
    <div className="w-full bg-black text-white">
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-10 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Product Image */}
          <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-neutral-900">
            <span className="absolute top-4 left-4 z-10 bg-amber-700 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider">
              Hot
            </span>
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-start">
            <h1 className="text-4xl md:text-5xl font-serif leading-tight mb-4">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-6">
              <span className="text-amber-500">★★★★★</span>
              <span className="text-neutral-400 text-sm">
                4.7 (128 reviews)
              </span>
            </div>

            <div className="flex items-center gap-4 mb-8">
              <span className="text-3xl font-bold">${product.price}</span>
              <span className="text-lg text-neutral-500 line-through">
                ${(product.price * 2).toFixed(2)}
              </span>
            </div>

            <p className="text-neutral-300 leading-relaxed mb-10 max-w-xl">
              {product.description ||
                "Classic premium design with high-quality materials."}
            </p>

            <button
              onClick={() => addToCart(product, 1)}
              className="w-full md:w-fit bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-3"
            >
              <FiShoppingCart size={20} />
              ADD TO CART
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
