"use client";
import { useState, useEffect, use } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  FiShoppingCart,
  FiMinus,
  FiPlus,
  FiArrowLeft,
  FiShield,
  FiTruck,
} from "react-icons/fi";
import { motion } from "framer-motion";

// Import your raw data file directly
import { products } from "@/data/products";
// Note: If your data/products.js uses 'export default', change the line above to:
// import products from "@/data/products";

export default function ProductDetailPage({ params: paramsPromise }) {
  const params = use(paramsPromise);
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Look up the item directly inside your local data array matching the route ID
    const foundProduct = products.find(
      (item) => String(item.id) === String(params.id),
    );

    if (foundProduct) {
      setProduct(foundProduct);
    } else {
      // Fallback object in case a user manually enters an invalid product ID in the URL
      setProduct({
        id: params.id,
        name: `Premium Item #${params.id}`,
        price: "0.00",
        image:
          "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800",
        rating: 4.5,
        ratingCount: 0,
        description:
          "Product details could not be parsed from local inventory specifications.",
      });
    }
    setIsLoading(false);
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-black">
        <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleCommitToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  return (
    <div className="min-h-[calc(100vh-68px)] w-full bg-black text-white px-4 py-8 md:py-16 md:px-8 max-w-6xl mx-auto flex flex-col justify-center">
      {/* Return Navigation Trigger */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-gray-500 hover:text-amber-500 transition-colors text-xs uppercase tracking-widest font-bold mb-8 w-fit"
      >
        <FiArrowLeft size={16} /> Return to Storefront
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Visual Presentation Element */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="relative h-[400px] md:h-[520px] w-full rounded-3xl overflow-hidden border border-white/5 bg-neutral-950 shadow-2xl"
        >
          {product.image && (
            <Image
              src={product.image}
              alt={product.name || "Product Image"}
              fill
              className="object-cover select-none"
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </motion.div>

        {/* Informational Interface Panel */}
        <motion.div
          initial={{ opacity: 0, x: 15 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="flex flex-col h-full justify-center"
        >
          <span className="text-xs uppercase font-sans font-bold tracking-[0.25em] text-amber-500 mb-2">
            SunCart Exclusive
          </span>
          <h1 className="text-3xl md:text-4xl font-serif font-medium tracking-wide mb-3 text-white">
            {product.name}
          </h1>

          {/* User Score Metrics */}
          <div className="flex items-center gap-2 mb-6 text-sm">
            <span className="text-amber-500 font-bold">
              ★ {product.rating || "4.5"}
            </span>
            <span className="text-gray-600">|</span>
            <span className="text-gray-400 font-sans">
              {product.ratingCount || "0"} Verified Reviews
            </span>
          </div>

          {/* Absolute Pricing Target */}
          <div className="text-2xl md:text-3xl font-bold font-sans tracking-tight text-white mb-6">
            ${product.price}
          </div>

          {/* Description Block */}
          <p className="text-gray-400 font-sans leading-relaxed text-sm mb-8 border-b border-white/5 pb-6">
            {product.description}
          </p>

          {/* Counter Control Matrix */}
          <div className="flex flex-col gap-3 mb-8">
            <span className="text-[11px] uppercase tracking-wider font-semibold text-gray-500">
              Select Quantity
            </span>
            <div className="flex items-center border border-white/10 w-fit rounded-xl bg-white/[0.01]">
              <button
                onClick={handleDecrement}
                className="p-3.5 text-gray-400 hover:text-white transition-colors"
              >
                <FiMinus size={14} />
              </button>
              <span className="w-12 text-center font-mono text-sm font-bold select-none text-white">
                {quantity}
              </span>
              <button
                onClick={handleIncrement}
                className="p-3.5 text-gray-400 hover:text-white transition-colors"
              >
                <FiPlus size={14} />
              </button>
            </div>
          </div>

          {/* Cart Pipeline Dispatcher */}
          <button
            onClick={handleCommitToCart}
            className="w-full bg-amber-600 hover:bg-amber-500 text-black font-sans font-bold py-4 rounded-xl transition-all tracking-wider text-xs uppercase flex items-center justify-center gap-2 shadow-lg mb-8"
          >
            <FiShoppingCart size={16} /> Add to Selection Bag — $
            {(parseFloat(product.price || 0) * quantity).toFixed(2)}
          </button>

          {/* Base Trust Props Footer */}
          <div className="grid grid-cols-2 gap-4 border-t border-white/5 pt-6 text-[11px] text-gray-500 uppercase tracking-widest font-medium">
            <div className="flex items-center gap-2">
              <FiTruck className="text-amber-500 text-base" /> Complimentary
              Delivery
            </div>
            <div className="flex items-center gap-2">
              <FiShield className="text-amber-500 text-base" /> Authentic
              Warranty
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
