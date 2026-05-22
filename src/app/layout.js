import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // Ensure this is imported
import { CartProvider } from "@/context/CartContext";

export const metadata = {
  title: "SunCart — Luxury Summer Storefront",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      {/* min-h-dvh: Sets exact screen height (mobile friendly)
        flex flex-col: Allows us to pin the footer
      */}
      <body className="bg-[#0A0A0A] min-h-dvh flex flex-col antialiased">
        <CartProvider>
          <Navbar />
          
          {/* flex-grow: Forces this area to take up all remaining space 
            between the Navbar and the Footer.
          */}
          <main className="flex-grow w-full">
            {children}
          </main>
          
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}