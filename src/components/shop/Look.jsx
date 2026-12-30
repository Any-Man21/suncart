"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { PiPlus } from "react-icons/pi";
import { pick } from "@/data/products";
import { addToCart } from "@/lib/shop";
import { flyToBag } from "@/lib/fly";
import { Price } from "@/components/ui/Bits";
import { LineImage } from "@/components/layout/Panels";

/** A photo with points that open a small product card. */
export default function Look({ look, className = "aspect-[4/5]", sizes = "(max-width: 768px) 95vw, 50vw" }) {
  const [active, setActive] = useState(null);
  const spot = active === null ? null : look.spots[active];
  const product = spot && pick(spot[2])[0];
  return (
    <div className={`relative overflow-hidden rounded-[28px] bg-raise ${className}`} onKeyDown={(e) => e.key === "Escape" && setActive(null)}>
      <Image src={look.photo} alt={`${look.title}. ${look.text}`} fill sizes={sizes} className={`object-cover transition-transform duration-1000 ease-out ${active === null ? "" : "scale-105"}`} />
      {look.spots.map(([x, y, slug], i) => (
        <button key={slug} className={`absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-colors pulse isolate ${active === i ? "bg-ink text-bg" : "bg-sun text-on-sun"}`} style={{ left: `${x}%`, top: `${y}%` }} aria-expanded={active === i} aria-label={`Shop similar: ${pick(slug)[0].name}`} onClick={() => setActive(active === i ? null : i)}>
          <PiPlus className={`relative transition-transform duration-300 ${active === i ? "rotate-45" : ""}`} />
        </button>
      ))}
      <>
        {product && (
          <div key={product.id} data-product className={`enter absolute inset-x-3 flex items-center gap-3 rounded-[20px] bg-surface p-2.5 shadow-lift ${spot[1] > 68 ? "top-3" : "bottom-3"}`}>
            <LineImage line={{ image: product.photo }} size={64} />
            <div className="min-w-0 flex-1"><p className="text-sm text-muted">Shop similar</p><Link className="block truncate font-semibold hover:underline" href={`/products/${product.slug}`}>{product.name}</Link><Price product={product} className="text-sm" /></div>
            {product.stock ? <button className="btn btn-sm btn-ink" onClick={(e) => { if (addToCart(product)) flyToBag(e.currentTarget); }}>Add</button> : <span className="pr-2 text-sm">Sold out</span>}
          </div>
        )}
      </>
    </div>
  );
}
