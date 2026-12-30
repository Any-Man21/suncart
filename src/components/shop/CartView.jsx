"use client";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { PiGift, PiTag, PiX } from "react-icons/pi";
import { bestsellers } from "@/data/products";
import { GIFT_WRAP, promos } from "@/lib/pricing";
import { applyPromo, moveToCart, patchCheckout, removeLine, removeSaved, resolveLines, saveForLater, savedStore, setQty, useCart, useMoney } from "@/lib/shop";
import { useStore } from "@/lib/store";
import { DeliveryMeter, LineImage } from "@/components/layout/Panels";
import { Empty, Quantity } from "@/components/ui/Bits";
import { Words } from "@/components/ui/Motion";
import Rail from "./Rail";

export function PromoForm() {
  const { promo, totals } = useCart();
  const [error, setError] = useState("");
  if (promo) {
    const idle = !totals.discount && !promos[promo].freeShipping;
    return <div className="flex items-center justify-between gap-2 rounded-2xl bg-raise py-2 pl-4 pr-2 text-sm"><span className="flex items-center gap-2"><PiTag /><span><strong>{promo}</strong> {idle ? `needs a bag over $${promos[promo].min}` : promos[promo].label}</span></span><button className="icon-btn !h-9 !w-9 !text-base" aria-label="Remove code" onClick={() => patchCheckout({ promo: null })}><PiX /></button></div>;
  }
  return (
    <form onSubmit={(e) => { e.preventDefault(); setError(applyPromo(new FormData(e.currentTarget).get("code")) ?? ""); }}>
      <div className="flex gap-2"><input name="code" required placeholder="Promo code" aria-label="Promo code" aria-invalid={!!error} aria-describedby="promo-error" className="field uppercase placeholder:normal-case" onChange={() => setError("")} /><button className="btn btn-line">Apply</button></div>
      <p id="promo-error" role="alert" className="mt-1.5 text-sm font-semibold text-coral">{error}</p>
    </form>
  );
}

export function Totals({ totals, known = false }) {
  const money = useMoney();
  const rows = [["Subtotal", totals.subtotal], totals.discount > 0 && ["Discount", -totals.discount], totals.wrap > 0 && ["Gift wrap", totals.wrap], [known ? "Delivery" : "Standard delivery", totals.shipping || "Free"], ["Estimated tax", totals.tax]].filter(Boolean);
  return (
    <dl className="grid gap-2 tabular-nums">
      {rows.map(([k, v]) => <div key={k} className={`flex justify-between ${v < 0 ? "font-semibold text-coral" : ""}`}><dt>{k}</dt><dd>{typeof v === "string" ? v : money(v)}</dd></div>)}
      <div className="mt-2 flex items-baseline justify-between border-t border-line pt-4 font-semibold"><dt className="text-lg">Total</dt><dd className="display text-3xl"><span key={totals.total} className="enter inline-block">{money(totals.total)}</span></dd></div>
    </dl>
  );
}

export default function CartView() {
  const { lines, totals, giftWrap, note } = useCart();
  const saved = resolveLines(useStore(savedStore));
  const money = useMoney();
  return (
    <div className="pt-32">
      <div className="wrap">
        <Words as="h1" text="Your bag" className="h1 mb-10" />
        {!lines.length ? (
          <Empty title="Nothing in here yet" text="Add something bright and it will show up here."><Link className="btn btn-sun" href="/products">Shop everything</Link><Link className="btn btn-line" href="/deals">See the deals</Link></Empty>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_24rem]">
            <ul>
              <>
                {lines.map((l) => (
                  <li key={l.key} className="overflow-hidden">
                    <div className="flex gap-5 border-t border-line py-6">
                      <Link href={l.href}><LineImage line={l} size={120} /></Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex justify-between gap-4"><Link href={l.href} className="h3 display hover:underline">{l.name}</Link><p className="text-lg font-semibold tabular-nums">{money(l.price * l.qty)}</p></div>
                        <p className="mt-1 text-muted">{l.detail}{l.qty > 1 && `, ${money(l.price)} each`}</p>
                        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 text-sm"><Quantity value={l.qty} max={l.stock} onChange={(q) => setQty(l.key, q)} /><button className="link" onClick={() => saveForLater(l.key)}>Save for later</button><button className="link" onClick={() => removeLine(l.key)}>Remove</button></div>
                      </div>
                    </div>
                  </li>
                ))}
              </>
            </ul>
            <aside aria-label="Summary" className="panel grid gap-5 p-6 lg:sticky lg:top-28">
              <DeliveryMeter totals={totals} />
              <PromoForm />
              <div>
                <label className="flex items-center gap-3"><input type="checkbox" className="h-5 w-5 accent-[var(--sea)]" checked={giftWrap} onChange={(e) => patchCheckout({ giftWrap: e.target.checked })} /><PiGift className="text-xl" /> Gift wrap, {money(GIFT_WRAP)}</label>
                <>{giftWrap && <div className="enter overflow-hidden"><textarea className="field mt-3" rows={2} maxLength={160} placeholder="Add a note to the card" aria-label="Gift note" value={note} onChange={(e) => patchCheckout({ note: e.target.value })} /></div>}</>
              </div>
              <Totals totals={totals} />
              <Link className="btn btn-sun" href="/checkout">Check out</Link>
            </aside>
          </div>
        )}
        {saved.length > 0 && (
          <section className="pt-16"><h2 className="h3 mb-5">Saved for later</h2>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{saved.map((l) => <li key={l.key} className="panel flex items-center gap-4 p-3"><LineImage line={l} size={72} /><div className="min-w-0 flex-1"><p className="truncate font-semibold">{l.name}</p><p className="text-sm text-muted">{money(l.price)}, {l.detail}</p><p className="mt-1 flex gap-4 text-sm"><button className="link font-semibold" onClick={() => moveToCart(l.key)}>Move to bag</button><button className="link" onClick={() => removeSaved(l.key)}>Remove</button></p></div></li>)}</ul>
          </section>
        )}
      </div>
      <Rail className="pt-24" title="Popular right now" products={bestsellers.slice(0, 10)} />
    </div>
  );
}
