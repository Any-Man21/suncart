import { FiX } from "react-icons/fi";
import Link from "next/link";

export default function MobileMenu({ isOpen, onClose }) {
  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden transition-all duration-300 ${isOpen ? "visible" : "invisible"}`}
    >
      {/* Dark Overlay Background */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />

      {/* Drawer Body Sliding from Left */}
      <div
        className={`absolute left-0 top-0 h-full w-72 bg-sun-black border-r border-white/10 p-6 flex flex-col shadow-2xl transition-transform duration-300 transform ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-between items-center mb-8">
          <span className="text-xl font-bold tracking-widest text-sun-gold">
            SUNCART
          </span>
          <button
            onClick={onClose}
            className="text-2xl text-gray-400 hover:text-white"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex flex-col gap-6 text-lg font-medium">
          <Link
            href="/"
            onClick={onClose}
            className="hover:text-sun-gold transition"
          >
            Home
          </Link>
          <Link
            href="/products"
            onClick={onClose}
            className="hover:text-sun-gold transition"
          >
            Products
          </Link>
          <Link
            href="/profile"
            onClick={onClose}
            className="hover:text-sun-gold transition"
          >
            My Profile
          </Link>
        </nav>
      </div>
    </div>
  );
}
