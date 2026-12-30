"use client";
import { useRef } from "react";
import { PiCaretLeft, PiCaretRight } from "react-icons/pi";
import { Reveal, Words } from "@/components/ui/Motion";
import ProductCard from "./ProductCard";

/** A sideways row of products with native scrolling and buttons. */
export default function Rail({ title, products, action, className = "" }) {
  const track = useRef(null);
  const go = (dir) => track.current.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: "smooth" });
  if (!products.length) return null;
  return (
    <section className={className}>
      <div className="wrap mb-8 flex items-end justify-between gap-6">
        <Words text={title} className="h2" />
        <div className="flex shrink-0 items-center gap-2">
          {action}
          <button className="icon-btn hidden bg-raise sm:grid" onClick={() => go(-1)} aria-label="Scroll back"><PiCaretLeft /></button>
          <button className="icon-btn hidden bg-raise sm:grid" onClick={() => go(1)} aria-label="Scroll on"><PiCaretRight /></button>
        </div>
      </div>
      <div ref={track} className="no-bar flex snap-x snap-mandatory scroll-px-[max(1.25rem,calc((100vw-78rem)/2))] gap-4 overflow-x-auto px-[max(1.25rem,calc((100vw-78rem)/2))] pb-4 md:gap-6">
        {products.map((p, i) => (
          <Reveal key={p.id} delay={Math.min(i, 5) * 0.07} className="w-[62vw] max-w-72 shrink-0 snap-start sm:w-64 lg:w-72"><ProductCard product={p} /></Reveal>
        ))}
      </div>
    </section>
  );
}
