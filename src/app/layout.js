import "./globals.css";
import Navbar from "@/components/Navbar";
import AnnouncementMarquee from "@/components/AnnouncementMarquee";
import Footer from "@/components/Footer";

export const metadata = {
  title: "SunCart | Summer Essentials",
  description: "Modern summer eCommerce platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark">
      <body className="min-h-screen flex flex-col bg-sun-black text-white">
        <AnnouncementMarquee />
        <Navbar />
        
        {/* Main Content Area */}
        <main className="flex-grow">
          {children}
        </main>
        
      </body>
    </html>
  );
}