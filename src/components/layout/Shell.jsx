"use client";
import Header from "./Header";
import Footer from "./Footer";
import { BackToTop, Chat, CompareBar, Toaster } from "./Floating";
import { CartDrawer, MobileMenu, QuickView, SearchPanel, SizeGuide } from "./Panels";

export default function Shell({ children }) {
  return (
    <>
      <a href="#main" className="btn btn-ink fixed left-4 top-3 z-[100] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" className="flex-1">{children}</main>
      <Footer />
      <SearchPanel />
      <CartDrawer />
      <MobileMenu />
      <QuickView />
      <SizeGuide />
      <CompareBar />
      <Chat />
      <BackToTop />
      <Toaster />
    </>
  );
}
