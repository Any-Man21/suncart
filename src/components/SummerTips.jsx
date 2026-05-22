"use client";
import Link from "next/link";
import { FiArrowRight, FiDroplet, FiSun, FiLayers } from "react-icons/fi";

export default function SummerFeatures() {
  // Configured tips data to align with your design text
  const tips = [
    {
      id: 1,
      icon: <FiDroplet />,
      title: "Stay Hydrated",
      desc: "Drink plenty of water throughout the day.",
    },
    {
      id: 2,
      icon: <FiSun />,
      title: "Use Sunscreen",
      desc: "Apply SPF 30+ every 2 hours outdoors.",
    },
    {
      id: 3,
      icon: <FiLayers />,
      title: "Wear Light Clothes",
      desc: "Choose breathable fabrics to stay cool.",
    },
    {
      id: 4,
      icon: <FiSun className="rotate-45" />, // Custom twist styling for skin protection layout mapping
      title: "Protect Your Skin",
      desc: "Reapply sunscreen and avoid harsh sun 10am – 4pm.",
    },
  ];

  // Configured high-end brand assets to fill panels
  const brands = [
    {
      name: "Ray-Ban",
      style: "font-serif tracking-tighter italic font-black text-xl",
    },
    { name: "LAKMÉ", style: "font-sans tracking-[0.3em] font-light text-sm" },
    {
      name: "H&M",
      style: "font-serif italic font-semibold text-2xl tracking-tight",
    },
    { name: "FOSSIL", style: "font-sans tracking-[0.2em] font-medium text-xs" },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-6 md:px-12 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* LEFT COMPONENT: SUMMER CARE TIPS (Spans 7 out of 12 columns on desktop) */}
        <div className="lg:col-span-7 bg-white/[0.01] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <h2 className="font-serif text-lg tracking-[0.2em] text-sun-gold uppercase mb-8">
              Summer Care Tips
            </h2>

            {/* Horizontal Icons Matrix Grid */}
            <div className=" text-yellow-500 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              {tips.map((tip) => (
                <div key={tip.id} className="flex flex-col items-center group">
                  {/* Gold Linear Icon Wireframe Box */}
                  <div className="text-sun-gold text-2xl mb-4 p-2 relative transition-transform duration-300 group-hover:scale-110">
                    {tip.icon}
                  </div>
                  {/* Metadata Text Layers */}
                  <h4 className="text-white text-xs font-semibold tracking-wide font-sans mb-2">
                    {tip.title}
                  </h4>
                  <p className="text-gray-500 text-[11px] leading-relaxed font-sans max-w-[120px]">
                    {tip.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT COMPONENT: TOP BRANDS PANEL (Spans 5 out of 12 columns on desktop) */}
        <div className="lg:col-span-5 bg-white/[0.01] border border-white/5 rounded-3xl p-6 flex flex-col justify-between">
          <div>
            {/* Header section with explicit View All alignment rule */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-serif text-lg tracking-[0.2em] text-sun-gold uppercase">
                Top Brands
              </h2>
              <Link
                href="/products"
                className="group flex items-center gap-1.5 text-sun-gold hover:text-green transition font-sans text-xs font-bold tracking-widest uppercase"
              >
                View All
                <FiArrowRight className="text-xs group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Premium Brands Alignment Box */}
            <div className="grid grid-cols-4 gap-3">
              {brands.map((brand, idx) => (
                <div
                  key={idx}
                  className="aspect-square bg-black border border-white/[0.04] rounded-xl flex items-center justify-center p-2 text-center text-white/40 hover:text-white hover:border-sun-gold/20 transition-all duration-300 group cursor-pointer"
                >
                  <span
                    className={`${brand.style} select-none transition-transform duration-300 group-hover:scale-105`}
                  >
                    {brand.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
