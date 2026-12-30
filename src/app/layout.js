import { Anybody, Instrument_Sans } from "next/font/google";
import Shell from "@/components/layout/Shell";
import { themeScript } from "@/lib/theme-script";
import "./globals.css";

const display = Anybody({ subsets: ["latin"], axes: ["wdth"], variable: "--font-anybody" });
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata = {
  title: { default: "SunCart, everything for a day in the sun", template: "%s | SunCart" },
  description: "Sunglasses, swimwear, sun care and beach gear in one bright shop. A front-end demonstration store.",
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1f9fa" },
    { media: "(prefers-color-scheme: dark)", color: "#061a24" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="flex min-h-dvh flex-col">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
