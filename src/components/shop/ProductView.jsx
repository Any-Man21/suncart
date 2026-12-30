"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { useEffect, useRef, useState } from "react";
import { PiArrowCounterClockwise, PiHandbag, PiPlus, PiShareNetwork, PiShieldCheck, PiTruck } from "react-icons/pi";
import { getDetails, getProduct, pairsWith, related } from "@/data/products";
import { addToCart, markViewed, openPanel, recentStore, useMoney } from "@/lib/shop";
import { useStore } from "@/lib/store";
import { flyToBag } from "@/lib/fly";
import { Price, Stars } from "@/components/ui/Bits";
import { Reveal, Words } from "@/components/ui/Motion";
import BuyBox, { share } from "./BuyBox";
import ProductReviews from "./ProductReviews";
import Rail from "./Rail";

function Gallery({ product }) {
  const [at, setAt] = useState(0);
  const [zoom, setZoom] = useState(null);
  const names = ["Full view", "Close-up", "Detail"];
  return (
    <div className="grid gap-3 md:grid-cols-[5.5rem_1fr]">
      <div className="order-2 flex gap-3 md:order-1 md:flex-col" role="group" aria-label="Photos">
        {product.gallery.map((src, i) => (
          <button key={src} aria-pressed={at === i} aria-label={names[i]} onClick={() => setAt(i)} className={`relative aspect-[4/5] w-20 overflow-hidden rounded-2xl ring-ink transition md:w-full ${at === i ? "ring-[3px]" : "opacity-65 hover:opacity-100"}`}><Image src={src} alt="" fill sizes="88px" className="object-cover" /></button>
        ))}
      </div>
      <div className="relative order-1 aspect-[4/5] cursor-zoom-in overflow-hidden rounded-[28px] bg-raise md:order-2" onPointerLeave={() => setZoom(null)}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const b = e.currentTarget.getBoundingClientRect();
          setZoom([((e.clientX - b.left) / b.width) * 100, ((e.clientY - b.top) / b.height) * 100]);
        }}>
        <>
          <div key={at} className="enter absolute inset-0">
            <Image src={product.gallery[at]} alt={`${product.name}, ${names[at].toLowerCase()}`} fill loading="eager" fetchPriority="high" sizes="(max-width: 1024px) 95vw, 50vw" className="object-cover transition-transform duration-300 ease-out" style={zoom ? { transform: "scale(1.9)", transformOrigin: `${zoom[0]}% ${zoom[1]}%` } : undefined} />
          </div>
        </>
      </div>
    </div>
  );
}

function Together({ product }) {
  const items = [product, ...pairsWith(product, 2)];
  const [off, setOff] = useState([]);
  const money = useMoney();
  const on = items.filter((p) => !off.includes(p.id) && p.stock);
  return (
    <section className="wrap pt-24">
      <Words text="Wear it with" className="h2 mb-8" />
      <Reveal className="panel grid items-center gap-8 p-5 md:p-8 lg:grid-cols-[1fr_18rem]">
        <ul className="flex items-center gap-2 sm:gap-4">
          {items.map((p, i) => (
            <li key={p.id} className="contents">
              {i > 0 && <PiPlus className="shrink-0 text-xl" aria-hidden />}
              <div className={`min-w-0 flex-1 transition-opacity ${on.includes(p) ? "" : "opacity-45"}`}>
                <Link href={`/products/${p.slug}`} className="relative block aspect-square overflow-hidden rounded-[20px]"><Image src={p.photo} alt={p.name} fill sizes="(max-width: 768px) 30vw, 260px" className="object-cover" /></Link>
                <label className="mt-3 flex items-start gap-2"><input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-[var(--sea)]" disabled={!p.stock} checked={on.includes(p)} onChange={() => setOff((o) => (o.includes(p.id) ? o.filter((x) => x !== p.id) : [...o, p.id]))} /><span className="min-w-0"><span className="block truncate text-sm font-semibold sm:text-base">{p.name}</span><Price product={p} className="text-sm" /></span></label>
              </div>
            </li>
          ))}
        </ul>
        <div><p className="text-muted">Together</p><p className="display mb-4 text-4xl tabular-nums">{money(on.reduce((n, p) => n + p.price, 0))}</p><button className="btn btn-sun w-full" disabled={!on.length} onClick={() => { on.forEach((p) => addToCart(p, { silent: true })); openPanel("cart"); }}>Add {on.length} to bag</button></div>
      </Reveal>
    </section>
  );
}

export default function ProductView({ product }) {
  const buy = useRef(null);
  const [past, setPast] = useState(false);
  const d = getDetails(product);
  const recent = useStore(recentStore).filter((id) => id !== product.id).map(getProduct).filter(Boolean);

  useEffect(() => markViewed(product.id), [product.id]);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setPast(!e.isIntersecting && e.boundingClientRect.bottom < 100));
    io.observe(buy.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className="pt-28">
      <div className="wrap" data-product>
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted"><ol className="flex flex-wrap gap-2"><li><Link className="link" href="/products">Shop</Link></li><li aria-hidden>/</li><li><Link className="link" href={`/products?category=${product.category}`}>{product.categoryName}</Link></li><li aria-hidden>/</li><li aria-current="page">{product.name}</li></ol></nav>
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <Gallery key={product.id} product={product} />
          <div ref={buy} className="self-start lg:sticky lg:top-28">
            <div className="flex items-start justify-between gap-4"><Words as="h1" text={product.name} className="text-4xl md:text-5xl" /><button className="icon-btn shrink-0 bg-raise" aria-label="Share" onClick={() => share(product)}><PiShareNetwork /></button></div>
            <a href="#reviews" className="mt-3 inline-block hover:underline"><Stars value={product.rating} count={`${product.reviews} reviews`} /></a>
            <p className="my-4 flex items-center gap-3 text-3xl"><Price product={product} />{product.sale > 0 && <span className="rounded-full bg-sun px-3 py-1 text-sm font-semibold text-on-sun">Save {product.sale}%</span>}</p>
            <p className="mb-6 text-lg text-muted">{product.blurb}</p>
            <BuyBox key={product.id} product={product} />
            <ul className="mt-7 grid gap-2.5 border-t border-line pt-6 text-[0.95rem]">
              <li className="flex items-center gap-3"><PiTruck className="text-xl text-sea" /> Free standard delivery from $100</li><li className="flex items-center gap-3"><PiArrowCounterClockwise className="text-xl text-sea" /> 60 days to send it back</li><li className="flex items-center gap-3"><PiShieldCheck className="text-xl text-sea" /> Two-year guarantee</li>
            </ul>
            <div className="mt-5">
              {[["Materials", d.materials], ["Fit", d.fit], ["Looking after it", d.care]].map(([t, text]) => <details key={t} name="spec" className="group border-t border-line py-4"><summary className="flex justify-between font-semibold">{t}<PiPlus className="transition-transform group-open:rotate-45" /></summary><p className="pt-2 text-muted">{text}</p></details>)}
            </div>
          </div>
        </div>
      </div>

      <Together key={product.id} product={product} />
      <ProductReviews product={product} />
      <Rail className="pt-24" title={`More ${product.categoryName.toLowerCase()}`} products={related(product)} />
      <Rail className="pt-24" title="You looked at these" products={recent} />

      <>
        {past && (
          <div data-product className="no-print fixed inset-x-4 bottom-4 z-[41] mx-auto flex max-w-xl items-center gap-3 rounded-full bg-surface p-2 shadow-lift max-sm:right-20">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full"><Image src={product.photo} alt="" fill sizes="48px" className="object-cover" /></span>
            <div className="min-w-0 flex-1"><p className="truncate font-semibold">{product.name}</p><Price product={product} className="text-sm" /></div>
            <button className="btn btn-sm btn-sun" disabled={!product.stock} onClick={(e) => { if (product.sizes) buy.current.scrollIntoView({ behavior: "smooth", block: "center" }); else if (addToCart(product)) flyToBag(e.currentTarget); }}><PiHandbag /> {!product.stock ? "Sold out" : product.sizes ? "Pick size" : "Add"}</button>
          </div>
        )}
      </>
    </div>
  );
}
