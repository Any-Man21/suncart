"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { useRouter } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { PiMagnifyingGlass, PiTrash, PiX } from "react-icons/pi";
import { bestsellers, categories, getProduct, pairsWith, search } from "@/data/products";
import { sizeTables } from "@/data/content";
import { FREE_SHIPPING_OVER, currencies } from "@/lib/pricing";
import { addToCart, closePanel, openQuick, recentStore, removeLine, setQty, settingsStore, uiStore, useCart, useMoney } from "@/lib/shop";
import { useStore } from "@/lib/store";
import Sheet from "@/components/ui/Sheet";
import { Empty, Price, Quantity, Stars } from "@/components/ui/Bits";
import BuyBox from "@/components/shop/BuyBox";
import { links } from "./Header";

const usePanel = (name) => useStore(uiStore).panel === name;
const closeOnLink = (e) => e.target.closest("a") && closePanel();

export function DeliveryMeter({ totals }) {
  const money = useMoney();
  const done = totals.toFreeShipping === 0;
  return (
    <div>
      <p className="mb-2 text-sm">{done ? "Standard delivery is on us." : <><strong>{money(totals.toFreeShipping)}</strong> more for free standard delivery.</>}</p>
      <div className="h-2.5 overflow-hidden rounded-full bg-raise">
        <div className="grow h-full origin-left rounded-full bg-sun" style={{ transform: `scaleX(${1 - totals.toFreeShipping / FREE_SHIPPING_OVER})` }} />
      </div>
    </div>
  );
}

export function LineImage({ line, size = 96 }) {
  return (
    <span className="relative block shrink-0 overflow-hidden rounded-2xl bg-raise" style={{ width: size, height: size * 1.15 }}>
      <Image src={line.image} alt="" fill sizes={`${size}px`} className={line.custom ? "object-contain" : "object-cover"} />
    </span>
  );
}

export function CartDrawer() {
  const open = usePanel("cart");
  const { lines, totals } = useCart();
  const money = useMoney();
  const first = lines.find((l) => l.product)?.product;
  const extras = first ? pairsWith(first, 6).filter((p) => !lines.some((l) => l.id === p.id)).slice(0, 2) : [];
  return (
    <Sheet open={open} onClose={closePanel} title={`Your bag${totals.count ? ` (${totals.count})` : ""}`}>
      {!lines.length ? (
        <Empty title="Nothing in here yet" text="Your bag is as empty as the beach at dawn.">
          <Link className="btn btn-sun" href="/products" onClick={closePanel}>Shop everything</Link>
        </Empty>
      ) : (
        <>
          <div className="px-6 pb-4"><DeliveryMeter totals={totals} /></div>
          <div className="flex-1 overflow-y-auto px-6">
            <ul>
              <>
                {lines.map((l) => (
                  <li key={l.key} className="enter overflow-hidden">
                    <div className="flex gap-4 border-b border-line py-4">
                      <LineImage line={l} size={84} />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex justify-between gap-2"><Link href={l.href} onClick={closePanel} className="font-semibold leading-snug hover:underline">{l.name}</Link><span className="font-semibold tabular-nums">{money(l.price * l.qty)}</span></div>
                        <p className="truncate text-sm text-muted">{l.detail}</p>
                        <div className="mt-auto flex items-center justify-between pt-2"><Quantity value={l.qty} max={l.stock} onChange={(q) => setQty(l.key, q)} /><button className="icon-btn" aria-label={`Remove ${l.name}`} onClick={() => removeLine(l.key)}><PiTrash /></button></div>
                      </div>
                    </div>
                  </li>
                ))}
              </>
            </ul>
            {extras.length > 0 && (
              <div className="py-5">
                <h3 className="mb-3 font-sans text-base font-semibold tracking-normal">Goes well with it</h3>
                {extras.map((p) => (
                  <div key={p.id} className="mb-2 flex items-center gap-3 rounded-2xl bg-raise p-2 pr-3">
                    <LineImage line={{ image: p.photo }} size={52} />
                    <div className="min-w-0 flex-1"><p className="truncate font-medium">{p.name}</p><Price product={p} className="text-sm" /></div>
                    <button className="btn btn-sm btn-ink" onClick={() => addToCart(p)}>Add</button>
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="grid gap-3 border-t border-line p-6">
            <div className="flex justify-between text-lg font-semibold"><span>Subtotal</span><span className="tabular-nums">{money(totals.subtotal)}</span></div>
            <Link className="btn btn-sun" href="/checkout" onClick={closePanel}>Check out</Link>
            <Link className="btn btn-line" href="/cart" onClick={closePanel}>View bag and add a code</Link>
          </div>
        </>
      )}
    </Sheet>
  );
}

const popular = ["straw hat", "linen", "aviator", "parasol", "blue towel"];

export function SearchPanel() {
  const open = usePanel("search");
  const router = useRouter();
  const [q, setQ] = useState("");
  const query = useDeferredValue(q);
  const [at, setAt] = useState(-1);
  const recent = useStore(recentStore).map(getProduct).filter(Boolean).slice(0, 4);
  const results = search(query, 8);
  const shown = query ? results : recent.length ? recent : bestsellers.slice(0, 4);
  const go = (href) => {
    closePanel();
    router.push(href);
  };
  return (
    <Sheet open={open} onClose={closePanel} side="top" label="Search">
      <form role="search" className="flex items-center gap-3 border-b border-line px-6 py-4" onSubmit={(e) => { e.preventDefault(); if (at >= 0 && shown[at]) go(`/products/${shown[at].slug}`); else if (q.trim()) go(`/products?q=${encodeURIComponent(q.trim())}`); }}>
        <PiMagnifyingGlass className="shrink-0 text-2xl" aria-hidden />
        <input autoFocus value={q} onChange={(e) => { setQ(e.target.value); setAt(-1); }} placeholder="What are you looking for?" aria-label="Search products" className="display w-full bg-transparent py-2 text-xl outline-none placeholder:text-muted/60 md:text-3xl"
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); setAt((i) => Math.min(shown.length - 1, i + 1)); }
            if (e.key === "ArrowUp") { e.preventDefault(); setAt((i) => Math.max(-1, i - 1)); }
          }} />
        <button type="button" className="icon-btn" onClick={closePanel} aria-label="Close search"><PiX /></button>
      </form>
      <div className="grid gap-6 p-6 md:grid-cols-[13rem_1fr]">
        <div>
          <p className="mb-2 text-sm text-muted">Popular</p>
          <div className="flex flex-wrap gap-2">{popular.map((p) => <button key={p} className="chip" onClick={() => setQ(p)}>{p}</button>)}</div>
        </div>
        <div>
          <p className="mb-2 text-sm text-muted" role="status">{query ? (results.length ? `Best matches for "${query}"` : `Nothing matches "${query}". Try a colour or a category.`) : recent.length ? "Recently viewed" : "Bestsellers"}</p>
          <ul className="grid gap-1 sm:grid-cols-2">
            {shown.map((p, i) => (
              <li key={p.id} className="enter">
                <button className={`flex w-full items-center gap-4 rounded-2xl p-2 text-left hover:bg-raise ${at === i ? "bg-raise" : ""}`} onClick={() => go(`/products/${p.slug}`)}>
                  <LineImage line={{ image: p.photo }} size={56} />
                  <span className="min-w-0"><span className="block truncate font-semibold">{p.name}</span><span className="block text-sm text-muted">{p.categoryName}</span><Price product={p} className="text-sm" /></span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Sheet>
  );
}

export function CurrencySelect({ className = "" }) {
  const { currency } = useStore(settingsStore);
  return (
    <label className={`inline-flex items-center gap-2 text-sm ${className}`}>Currency
      <select className="field !w-auto !min-h-10 !py-1" value={currency} onChange={(e) => settingsStore.set({ currency: e.target.value })}>{Object.keys(currencies).map((c) => <option key={c}>{c}</option>)}</select>
    </label>
  );
}

export function MobileMenu() {
  const open = usePanel("menu");
  return (
    <Sheet open={open} onClose={closePanel} side="left" title="Menu">
      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pb-8" onClick={closeOnLink}>
        <ul className="grid">
          {[["/products", "Shop all"], ...links].map(([href, name]) => <li key={href}><Link className="display block py-2.5 text-2xl" href={href}>{name}</Link></li>)}
        </ul>
        <div className="my-5 flex flex-wrap gap-2">{categories.map((c) => <Link key={c.id} className="chip" href={`/products?category=${c.id}`}>{c.name}</Link>)}</div>
        <ul className="grid grid-cols-2 gap-2 border-t border-line pt-5">
          {[["/account", "Account"], ["/wishlist", "Wishlist"], ["/compare", "Compare"], ["/track", "Track order"], ["/faq", "Help"], ["/contact", "Contact"]].map(([h, n]) => <li key={h}><Link className="link block py-1.5" href={h}>{n}</Link></li>)}
        </ul>
        <CurrencySelect className="mt-6" />
      </nav>
    </Sheet>
  );
}

export function QuickView() {
  const id = useStore(uiStore).quick;
  const product = id ? getProduct(id) : null;
  const close = () => openQuick(null);
  return (
    <Sheet open={!!product} onClose={close} side="center" label={product?.name}>
      {product && (
        <div data-product className="grid md:grid-cols-2">
          <div className="relative aspect-square md:aspect-auto md:min-h-[34rem]"><Image src={product.photo} alt={product.name} fill sizes="(max-width: 768px) 95vw, 450px" className="object-cover" /></div>
          <div className="flex flex-col gap-3 p-6 md:p-8">
            <div className="flex items-start justify-between gap-3"><h2 className="h3 !text-3xl">{product.name}</h2><button className="icon-btn -mr-2 -mt-1 shrink-0" onClick={close} aria-label="Close"><PiX /></button></div>
            <Stars value={product.rating} count={product.reviews} />
            <Price product={product} className="text-2xl" />
            <p className="mb-2 text-muted">{product.blurb}</p>
            <BuyBox key={product.id} product={product} />
            <Link className="link mt-2 w-fit" href={`/products/${product.slug}`} onClick={close}>See full details</Link>
          </div>
        </div>
      )}
    </Sheet>
  );
}

export function SizeTables() {
  const names = Object.keys(sizeTables);
  const [tab, setTab] = useState(names[0]);
  const [unit, setUnit] = useState("cm");
  const [head, ...rows] = sizeTables[tab];
  const convert = (v, i) => (unit === "in" && i > 0 && (tab !== "Footwear" || i === head.length - 1) ? v.replace(/[\d.]+/g, (n) => (n / 2.54).toFixed(1)) : v);
  return (
    <div>
      <div className="mb-4 flex flex-wrap justify-between gap-2">
        <div className="flex flex-wrap gap-2">{names.map((n) => <button key={n} className="chip" aria-pressed={tab === n} onClick={() => setTab(n)}>{n}</button>)}</div>
        <div className="flex gap-2">{["cm", "in"].map((u) => <button key={u} className="chip" aria-pressed={unit === u} onClick={() => setUnit(u)}>{u}</button>)}</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-96 text-left tabular-nums">
          <thead><tr>{head.map((h) => <th key={h} scope="col" className="border-b-2 border-ink p-3 font-semibold">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]} className="border-b border-line hover:bg-raise">{r.map((v, i) => i ? <td key={i} className="p-3">{convert(v, i)}</td> : <th key={i} scope="row" className="p-3 font-semibold">{v}</th>)}</tr>)}</tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-muted">Body measurements in {unit === "cm" ? "centimetres" : "inches"}. Swimwear uses the clothing sizes.</p>
    </div>
  );
}

export function SizeGuide() {
  const open = usePanel("sizes");
  return <Sheet open={open} onClose={closePanel} side="center" title="Size guide" className="!max-w-2xl"><div className="px-6 pb-7"><SizeTables /></div></Sheet>;
}
