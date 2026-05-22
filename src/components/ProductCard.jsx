"use client";
import Link from "next/link";
import Image from "next/image";
import { FiShoppingCart } from "react-icons/fi";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  if (!product) return null;

  const originalPrice = product.originalPrice || (product.price * 2).toFixed(2);
  const discountText = product.discount || "-50%";
  const reviewCount = product.reviews || ((product.id * 47) % 120) + 45;

  return (
    <div className="group bg-white/[0.02] border border-white/5 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 hover:border-sun-gold/30 hover:bg-white/[0.04] shadow-xl">
      <div className="relative h-60 w-full rounded-xl overflow-hidden bg-gradient-to-b from-neutral-900 to-transparent flex items-center justify-center">
        <span className="absolute top-3 left-3 z-10 bg-gradient-to-r from-orange-600 to-amber-600 text-white font-sans font-bold text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-md shadow-md">
          Hot
        </span>

        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105 select-none"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <div className="mt-4 flex flex-col flex-grow">
        <h3 className="font-sans font-medium text-white text-base tracking-wide line-clamp-1">
          {product.name}
        </h3>

        <div className="flex items-center gap-1.5 mt-2 text-xs">
          <div className="flex text-sun-gold">
            {"★★★★★".split("").map((star, i) => (
              <span
                key={i}
                className={
                  i < Math.floor(product.rating)
                    ? "text-sun-gold"
                    : "text-gray-600"
                }
              >
                {star}
              </span>
            ))}
          </div>
          <span className="text-gray-400 font-sans ml-1">
            {product.rating}{" "}
            <span className="text-gray-600">({reviewCount})</span>
          </span>
        </div>

        <div className="flex items-center gap-3 mt-4 mb-5">
          <span className="text-xl font-bold font-sans text-white">
            ${product.price}
          </span>
          <span className="text-sm font-sans text-gray-500 line-through tracking-wide">
            ${originalPrice}
          </span>
          <span className="bg-amber-500/10 border border-amber-500/20 text-amber-500 font-sans font-bold text-[11px] px-2 py-0.5 rounded-md">
            {discountText}
          </span>
        </div>

        <div className="flex items-center gap-3 mt-auto w-full">
          <Link
            href={`/products/${product.id}`}
            className="flex-1 border border-white/10 hover:border-sun-gold hover:bg-sun-gold hover:text-black text-white text-center font-sans tracking-widest font-bold text-xs uppercase py-3 rounded-xl transition-all duration-300"
          >
            View Details
          </Link>

          <button
            onClick={() => addToCart(product, 1)}
            className="border border-amber-500/30 bg-amber-500/[0.02] hover:bg-sun-gold text-sun-gold hover:text-black p-3 rounded-xl transition-all duration-300 flex items-center justify-center group-hover:border-amber-500/60"
            title="Quick add to cart"
          >
            <FiShoppingCart className="text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
}
