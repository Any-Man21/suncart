"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { FiShoppingCart, FiSearch, FiMenu, FiCrosshair } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import CartDrawer from "./CartDrawer";
import MobileMenu from "./MobileMenu";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname(); // Tracks current route path in real-time

  return (
    <>
      <nav className="bg-sun-black/95 backdrop-blur-md sticky top-0 z-40 px-6 md:px-12 py-3 border-b border-white/5 flex items-center justify-between">
        {/* LEFT SECTION: Hamburger Menu & Logo Layout */}
        <div className="flex items-center gap-4">
          {/* Mobile Hamburger Menu button */}
          <button
            onClick={() => setIsMenuOpen(true)}
            className="text-2xl text-white md:hidden hover:text-sun-gold transition p-1"
          >
            <FiMenu />
          </button>

          {/* Premium Branded SunCart Logo Frame */}
          <Link href="/" className="flex items-center gap-3 group">
            {/* Custom SVG Stylized Sun Motif Logo */}
            <svg
              className="w-8 h-8 text-sun-gold transform group-hover:rotate-45 transition-transform duration-500"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle
                cx="12"
                cy="12"
                r="4"
                fill="currentColor"
                fillOpacity="0.1"
              />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              <path d="M11 11c.5-.5 1.5-.5 2 0" strokeWidth="1.5" />
            </svg>
            <span className="text-xl font-serif tracking-[0.25em] text-white font-medium">
              SUNCART
            </span>
          </Link>
        </div>

        {/* CENTER SECTION: Desktop Menu Links (Dynamic Line Shifting) */}
        <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-wide">
          {/* HOME COMPONENT LINK */}
          <Link
            href="/"
            className={`font-sans relative pb-2 transition-all duration-300 ${
              pathname === "/"
                ? "text-white font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-sun-gold"
                : "text-gray-400 hover:text-white font-medium"
            }`}
          >
            Home
          </Link>

          {/* PRODUCTS COMPONENT LINK */}
          <Link
            href="/products"
            className={`font-sans relative pb-2 transition-all duration-300 ${
              pathname === "/products"
                ? "text-white font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-sun-gold"
                : "text-gray-400 hover:text-white font-medium"
            }`}
          >
            Products
          </Link>

          {/* MY PROFILE COMPONENT LINK */}
          <Link
            href="/profile"
            className={`font-sans relative pb-2 transition-all duration-300 ${
              pathname === "/profile"
                ? "text-white font-semibold after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[3px] after:bg-sun-gold"
                : "text-gray-400 hover:text-white font-medium"
            }`}
          >
            My Profile
          </Link>
        </div>

        {/* RIGHT SECTION: Search Bar Capsule, Cart Counter, & Profile Avatar */}
        <div className="flex items-center gap-6">
          {/* Custom Mapped Product Search Field */}
          <div className="hidden lg:flex items-center bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2 w-72 transition-all focus-within:border-sun-gold/50 focus-within:bg-white/[0.05]">
            <FiSearch className="text-gray-400 text-lg mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent border-none outline-none text-xs text-white placeholder-gray-500 w-full font-sans"
            />
            <FiCrosshair className="text-gray-500 text-sm ml-2 cursor-pointer hover:text-sun-gold transition flex-shrink-0" />
          </div>

          {/* Luxury Cart Drawer Trigger Button */}
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-white hover:text-sun-gold transition flex-shrink-0"
          >
            <FiShoppingCart className="text-2xl" />
            {/* Ambient-Glow Badge Accent */}
            <span className="absolute top-0 right-0 transform translate-x-1 -translate-y-0.5 bg-amber-500 text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(245,158,11,0.6)]">
              3
            </span>
          </button>

          {/* Profile Target Anchor */}
          <Link href="/profile" className="relative group flex-shrink-0">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-white/20 group-hover:border-sun-gold transition-colors duration-300">
              <Image
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop"
                alt="User Avatar"
                width={36}
                height={36}
                className="object-cover w-full h-full"
              />
            </div>
          </Link>
        </div>
      </nav>

      {/* Slide-out Drawer Component Hooks */}
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
