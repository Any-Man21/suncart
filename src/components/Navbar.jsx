"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import {
  FiShoppingCart,
  FiSearch,
  FiMenu,
  FiCrosshair,
  FiUser,
} from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import CartDrawer from "./CartDrawer";
import MobileMenu from "./MobileMenu";
import { useCart } from "@/context/CartContext";
import { authClient } from "@/lib/auth-client";

export default function Navbar() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  const { cartCount } = useCart();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const handleSignOut = async () => {
    await authClient.signOut({
      callbackURL: "/login",
    });
  };

  console.log("User Data Context Matrix:", user);

  return (
    <>
      <nav className="bg-sun-black/95 backdrop-blur-md sticky top-0 z-40 px-6 md:px-12 py-3 border-b border-white/5 flex items-center justify-between">
        {/* LEFT SECTION: Hamburger Menu & Logo */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsMenuOpen(true)}
            className="text-2xl text-white md:hidden hover:text-sun-gold transition p-1"
          >
            <FiMenu />
          </button>

          <Link href="/" className="flex items-center gap-3 group">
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

        {/* CENTER SECTION: Desktop Menu Links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-sm tracking-wide">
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

        {/* RIGHT SECTION: Search, Cart, Register, & Profile */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center bg-white/[0.03] border border-white/10 rounded-xl px-3 py-2 w-72 transition-all focus-within:border-sun-gold/50 focus-within:bg-white/[0.05]">
            <FiSearch className="text-gray-400 text-lg mr-2 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent border-none outline-none text-xs text-white placeholder-gray-500 w-full font-sans"
            />
            <FiCrosshair className="text-gray-500 text-sm ml-2 cursor-pointer hover:text-sun-gold transition flex-shrink-0" />
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-white hover:text-sun-gold transition flex-shrink-0"
          >
            <FiShoppingCart className="text-2xl" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 transform translate-x-1 -translate-y-0.5 bg-amber-500 text-black text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(245,158,11,0.6)] animate-pulse">
                {cartCount}
              </span>
            )}
          </button>

          {/* DYNAMIC AUTHENTICATION DISPLAY NODE */}
          <div className="hidden md:block">
            {isPending ? (
              "Loading..."
            ) : user ? (
              <span className="text-sm font-semibold text-amber-500 font-sans tracking-wide">
                Hello, <span className="text-white">{user.name}</span>
                <button
                  onClick={handleSignOut}
                  className="text-sm font-medium text-gray-400 hover:text-amber-500 bg-amber-700 p-2 rounded-full transition-colors duration-200 ml-2"
                >
                  Logout
                </button>
              </span>
            ) : (
              <Link
                href="/register"
                className="text-sm font-medium text-gray-400 hover:text-amber-500 transition-colors duration-200"
              >
                Register
              </Link>
            )}
          </div>

          {/* PROFILE AVATAR ELEMENT */}
          <Link href="/profile" className="relative group flex-shrink-0">
            <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-700 flex items-center justify-center hover:border-amber-500 transition cursor-pointer overflow-hidden relative">
              {user?.image ? (
                <Image
                  src={user.image}
                  alt={user.name || "User Avatar"}
                  fill
                  className="object-cover"
                  sizes="40px"
                />
              ) : (
                <FiUser className="text-gray-400 text-lg" />
              )}
            </div>
          </Link>
        </div>
      </nav>

      {/* Synchronized state injection directly into MobileMenu drawer */}
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        session={session}
      />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
