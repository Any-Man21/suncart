"use client";
import { FiX, FiUser, FiLogOut } from "react-icons/fi";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function MobileMenu({ isOpen, onClose, session }) {
  const user = session?.user;
  const router = useRouter();

  const handleSignOut = async () => {
    await authClient.signOut({
      callbackURL: "/login",
    });
    onClose(); // Close the drawer upon successful sign out
  };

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
        className={`absolute left-0 top-0 h-full w-72 bg-neutral-950 border-r border-white/10 p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 transform ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* TOP WRAPPER: Header and Navigation Links */}
        <div>
          <div className="flex justify-between items-center mb-8">
            <span className="text-xl font-serif tracking-[0.25em] text-sun-gold font-medium">
              SUNCART
            </span>
            <button
              onClick={onClose}
              className="text-2xl text-gray-400 hover:text-white transition p-1"
            >
              <FiX />
            </button>
          </div>

          <nav className="flex flex-col gap-6 text-base tracking-wide font-sans font-medium text-gray-300">
            <Link
              href="/"
              onClick={onClose}
              className="hover:text-sun-gold transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={onClose}
              className="hover:text-sun-gold transition-colors duration-200"
            >
              Products
            </Link>
            <Link
              href="/profile"
              onClick={onClose}
              className="hover:text-sun-gold transition-colors duration-200"
            >
              My Profile
            </Link>
          </nav>
        </div>

        {/* BOTTOM WRAPPER: Dynamic Mobile Auth & Logout Placement */}
        <div className="border-t border-white/5 pt-6 mt-auto">
          {user ? (
            // LOGGED IN STATE: Greetings context card + structural signature element + Logout
            <div className="flex flex-col gap-4">
              <span className="text-xs font-semibold text-amber-500 tracking-wider uppercase font-sans px-1">
                Hello,{" "}
                <span className="text-white normal-case">{user.name}</span>
              </span>

              <div className="flex items-center gap-4 bg-white/[0.02] border border-white/5 p-3 rounded-2xl">
                <div className="w-10 h-10 rounded-full bg-neutral-900 border border-neutral-800 overflow-hidden flex items-center justify-center flex-shrink-0 relative">
                  {user.image ? (
                    <img
                      src={user.image}
                      alt={user.name || "Avatar"}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <FiUser className="text-amber-500" size={18} />
                  )}
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-white text-sm font-bold tracking-wide truncate">
                    {user.name}
                  </span>
                  <span className="text-gray-500 text-[10px] font-mono tracking-tight truncate">
                    {user.email}
                  </span>
                </div>
              </div>

              {/* Mobile Logout Option */}
              <button
                onClick={handleSignOut}
                className="w-full mt-2 flex items-center justify-center gap-2 border border-red-500/20 bg-red-500/5 hover:bg-red-500/10 text-red-500 font-bold py-3 rounded-xl transition-all text-xs tracking-widest uppercase font-sans"
              >
                <FiLogOut className="text-sm" />
                Logout
              </button>
            </div>
          ) : (
            // LOGGED OUT STATE: Split navigation buttons pointing directly to authentication screens
            <div className="flex flex-col gap-3">
              <Link
                href="/login"
                onClick={onClose}
                className="w-full text-center border border-white/10 text-white font-medium py-3 rounded-xl hover:bg-white/[0.03] transition-all text-sm tracking-wider uppercase font-sans"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={onClose}
                className="w-full text-center bg-amber-600 hover:bg-amber-500 text-black font-bold py-3 rounded-xl transition-all text-sm tracking-wider uppercase font-sans shadow-[0_4px_20px_rgba(245,158,11,0.15)]"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
