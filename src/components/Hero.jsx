"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiArrowRight, FiTruck, FiRotateCcw, FiShield } from "react-icons/fi";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // High-end placeholder images representing premium summer assets
  const slides = [
    {
      id: 0,
      image:
        "https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=600&auto=format&fit=crop",
      alt: "Premium Polarized Sunglasses",
    },
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
      alt: "Sunscreen Sun Protection Guard",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?q=80&w=600&auto=format&fit=crop",
      alt: "Luxury Summer Essentials",
    },
  ];

  // Rotate through items automatically every 2 seconds (2000ms)
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative min-h-[90vh] bg-sun-black flex flex-col justify-between px-6 md:px-12 pt-12 pb-6 overflow-hidden">
      {/* Background radial glow detailing */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sun-gold/5 rounded-full blur-[120px] pointer-events-none z-0"></div>

      {/* MAIN HERO SPLIT CONTENT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center my-auto z-10 w-full max-w-7xl mx-auto">
        {/* LEFT COLUMN: Promotional Layout */}
        <div className="flex flex-col items-start text-left">
          {/* Tag */}
          <div className="flex items-center gap-2 text-sun-gold font-sans text-xs font-bold tracking-[0.2em] uppercase mb-4">
            <span>Hot Deals</span>
            <span className="text-sm">🔥</span>
          </div>

          {/* Editorial Display Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white tracking-wide uppercase leading-tight">
            Summer Sale
            <span className="block text-5xl sm:text-7xl lg:text-8xl font-black text-sun-gold tracking-tight mt-1 font-sans">
              50% OFF
            </span>
          </h1>

          {/* Subtitle description */}
          <p className="text-gray-400 text-sm sm:text-base max-w-sm mt-6 mb-8 font-sans leading-relaxed">
            Discover the best summer essentials for you and your loved ones.
          </p>

          {/* Framed Capsule Action Button */}
          <Link
            href="/products"
            className="group flex items-center gap-3 border border-sun-gold/40 bg-white/[0.02] hover:bg-sun-gold hover:text-black text-white px-8 py-3.5 rounded-lg transition-all duration-300 font-sans tracking-widest text-xs font-bold uppercase"
          >
            Shop Now
            <FiArrowRight className="text-sm group-hover:translate-x-1 transition-transform" />
          </Link>

          {/* PROGRESS SLIDE SWITCH INDICATORS */}
          <div className="flex items-center gap-6 mt-16 font-mono text-xs">
            {slides.map((slide, idx) => (
              <div
                key={slide.id}
                onClick={() => setCurrentSlide(idx)}
                className="flex items-center gap-2 cursor-pointer group"
              >
                <span
                  className={`transition-colors duration-300 ${currentSlide === idx ? "text-sun-gold font-bold" : "text-gray-600"}`}
                >
                  0{idx + 1}
                </span>
                <div
                  className={`h-[2px] transition-all duration-500 rounded-full ${
                    currentSlide === idx
                      ? "w-10 bg-sun-gold"
                      : "w-4 bg-white/10 group-hover:bg-white/30"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Auto-swapping Product Marquee Display Frame */}
        <div className="relative w-full h-[350px] sm:h-[450px] flex items-center justify-center">
          {/* Conceptual Tech Circle Graphic backdrop */}
          <div className="absolute w-[280px] h-[280px] sm:w-[380px] sm:h-[380px] border border-white/[0.03] rounded-full flex items-center justify-center pointer-events-none">
            <div className="w-[85%] h-[85%] border border-dashed border-sun-gold/10 rounded-full animate-[spin_40s_linear_infinite]"></div>
          </div>

          {/* Slide Window Wrapper */}
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 drop-shadow-[0_0_50px_rgba(255,215,0,0.08)]">
            {slides.map((slide, idx) => (
              <div
                key={slide.id}
                className={`absolute inset-0 transition-all duration-700 ease-in-out transform flex items-center justify-center ${
                  idx === currentSlide
                    ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 scale-95 translate-y-4 pointer-events-none"
                }`}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden border border-white/5 bg-gradient-to-b from-white/[0.03] to-transparent p-4 flex items-center justify-center">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    width={320}
                    height={320}
                    className="object-contain max-h-full rounded-xl mix-blend-lighten select-none"
                    priority
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BOTTOM TRUST BADGE STRIP PANEL */}
      <div className="w-full max-w-7xl mx-auto mt-auto z-10 pt-8">
        <div className="w-full bg-white/[0.01] border border-white/5 rounded-2xl grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/5 p-6 backdrop-blur-sm gap-y-4 md:gap-y-0">
          {/* Badge 1 */}
          <div className="flex items-center gap-4 px-2 md:px-6 py-2 md:py-0">
            <div className="text-sun-gold text-2xl p-3 bg-white/[0.02] border border-white/5 rounded-xl">
              <FiTruck />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold tracking-wide">
                Free Shipping
              </h4>
              <p className="text-gray-400 text-xs mt-0.5">On orders over $50</p>
            </div>
          </div>

          {/* Badge 2 */}
          <div className="flex items-center gap-4 px-2 md:px-6 py-2 md:py-0">
            <div className="text-sun-gold text-2xl p-3 bg-white/[0.02] border border-white/5 rounded-xl">
              <FiRotateCcw />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold tracking-wide">
                Easy Returns
              </h4>
              <p className="text-gray-400 text-xs mt-0.5">
                30-day return policy
              </p>
            </div>
          </div>

          {/* Badge 3 */}
          <div className="flex items-center gap-4 px-2 md:px-6 py-2 md:py-0">
            <div className="text-sun-gold text-2xl p-3 bg-white/[0.02] border border-white/5 rounded-xl">
              <FiShield />
            </div>
            <div>
              <h4 className="text-white text-sm font-semibold tracking-wide">
                Secure Payment
              </h4>
              <p className="text-gray-400 text-xs mt-0.5">
                100% secure checkout
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
