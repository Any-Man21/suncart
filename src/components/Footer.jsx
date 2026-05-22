import Link from "next/link";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiYoutube,
  FiPhone,
  FiMail,
  FiMapPin,
} from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="w-full bg-sun-black border-t border-white/5 font-sans mt-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-8">
        {/* MAIN FOUR-COLUMN INTERACTIVE CONTENT GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-4 items-start mb-12">
          {/* COLUMN 1: BRAND LOGO FRAME (Spans 3 columns) */}
          <div className="lg:col-span-3 flex flex-col items-start space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              {/* Matching SVG Sun Logo Motif */}
              <svg
                className="w-7 h-7 text-sun-gold transform group-hover:rotate-45 transition-transform duration-500"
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
              <span className="text-lg font-serif tracking-[0.25em] text-white font-medium">
                SUNCART
              </span>
            </Link>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-[200px]">
              Your destination for premium summer essentials.
            </p>
          </div>

          {/* COLUMN 2: QUICK LINKS (Spans 2 columns) */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/5 lg:pl-6 flex flex-col space-y-3">
            <h4 className="text-sun-gold text-xs font-bold tracking-[0.15em] uppercase mb-1">
              Quick Links
            </h4>
            <Link
              href="/"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              Products
            </Link>
            <Link
              href="/profile"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              My Profile
            </Link>
            <Link
              href="/privacy-policy"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              Privacy Policy
            </Link>
          </div>

          {/* COLUMN 3: CUSTOMER SERVICE (Spans 3 columns) */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/5 lg:pl-8 flex flex-col space-y-3">
            <h4 className="text-sun-gold text-xs font-bold tracking-[0.15em] uppercase mb-1">
              Customer Service
            </h4>
            <Link
              href="/faqs"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              FAQs
            </Link>
            <Link
              href="/shipping-returns"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              Shipping & Returns
            </Link>
            <Link
              href="/terms"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              Terms & Conditions
            </Link>
            <Link
              href="/contact"
              className="text-gray-400 hover:text-white transition text-xs sm:text-sm w-fit"
            >
              Contact Us
            </Link>
          </div>

          {/* COLUMN 4: DETAILED CONTACT INFO (Spans 4 columns) */}
          <div className="lg:col-span-4 lg:border-l lg:border-white/5 lg:pl-8 flex flex-col space-y-3.5 text-xs sm:text-sm text-gray-400">
            <h4 className="text-sun-gold text-xs font-bold tracking-[0.15em] uppercase mb-1">
              Contact Us
            </h4>
            <div className="flex items-center gap-3 group cursor-pointer hover:text-white transition">
              <FiPhone className="text-sun-gold text-sm flex-shrink-0" />
              <span>+1 234 567 8900</span>
            </div>
            <div className="flex items-center gap-3 group cursor-pointer hover:text-white transition">
              <FiMail className="text-sun-gold text-sm flex-shrink-0" />
              <span className="break-all">support@suncart.com</span>
            </div>
            <div className="flex items-start gap-3 group cursor-pointer hover:text-white transition">
              <FiMapPin className="text-sun-gold text-sm mt-0.5 flex-shrink-0" />
              <span className="leading-relaxed">
                123 Ocean Drive,
                <br />
                Miami, FL 33139, USA
              </span>
            </div>
          </div>
        </div>

        {/* BOTTOM ACCENT: SOCIAL MATRICES & DISCLOSURES PANEL */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-y-4 md:gap-y-0">
          {/* Copyright text matching the exact text structure */}
          <p className="text-gray-600 text-xs tracking-wide order-2 md:order-1">
            © 2026 SunCart. All rights reserved.
          </p>

          {/* Social circular-button layouts */}
          <div className="flex items-center gap-3 order-1 md:order-2">
            <span className="text-sun-gold text-xs font-bold tracking-[0.15em] uppercase mr-2 hidden sm:inline">
              Follow Us
            </span>
            {[
              { icon: <FiFacebook />, href: "https://facebook.com" },
              { icon: <FiInstagram />, href: "https://instagram.com" },
              { icon: <FiTwitter />, href: "https://twitter.com" },
              { icon: <FiYoutube />, href: "https://youtube.com" },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded-full border border-white/10 hover:border-sun-gold flex items-center justify-center text-white/60 hover:text-sun-gold transition-all duration-300 bg-white/[0.01]"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
