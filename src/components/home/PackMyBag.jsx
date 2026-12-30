"use client";
import { useState } from "react";
import { PiArrowsClockwise } from "react-icons/pi";
import { products } from "@/data/products";
import { addToCart, openPanel, useMoney } from "@/lib/shop";
import { LineImage } from "@/components/layout/Panels";
import { Reveal, Words } from "@/components/ui/Motion";

const plans = {
  Beach: ["swimwear", "beach", "sunglasses", "suncare", "bags"],
  "City break": ["clothing", "footwear", "sunglasses", "bags", "hats"],
  Hiking: ["bags", "hats", "footwear", "suncare", "sunglasses"],
  "Pool day": ["swimwear", "footwear", "suncare", "beach", "hats"],
};
const hiking = { bags: ["trailhead-45l", "ridge-travel-pack"], hats: ["ranchero-straw", "mustard-field-cap", "campo-flat-brim"], footwear: ["cork-two-strap-sandal", "city-walk-sandal"], sunglasses: ["headland-sport-wrap"] };

function pack(plan, budget, seed) {
  const cats = plans[plan];
  let left = budget;
  return cats.flatMap((cat, i) => {
    // Hold back enough for the cheapest item in each remaining category.
    const reserve = cats.slice(i + 1).reduce((n, c) => n + Math.min(...products.filter((p) => p.category === c && p.stock).map((p) => p.price)), 0);
    let pool = products.filter((p) => p.category === cat && p.stock && p.price <= left - reserve);
    if (plan === "Hiking") {
      const fit = pool.filter((p) => hiking[cat]?.includes(p.slug));
      if (fit.length) pool = fit;
    }
    if (!pool.length) return [];
    const target = left / (cats.length - i);
    pool.sort((a, b) => Math.abs(a.price - target) - Math.abs(b.price - target));
    const p = pool[(seed * (i + 2)) % Math.min(6, pool.length)];
    left -= p.price;
    return [p];
  });
}

export default function PackMyBag() {
  const [plan, setPlan] = useState("Beach");
  const [budget, setBudget] = useState(300);
  const [seed, setSeed] = useState(0);
  const money = useMoney();
  const items = pack(plan, budget, seed);
  const total = items.reduce((n, p) => n + p.price, 0);
  return (
    <section className="mt-20 bg-raise py-14 md:py-16">
      <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
        <div>
          <Words text="Pack my bag for me" className="h2" />
          <Reveal delay={0.1} className="mt-8 grid gap-8">
            <div><p className="mb-3 font-semibold">Where are you going?</p><div className="flex flex-wrap gap-2">{Object.keys(plans).map((p) => <button key={p} className="chip" aria-pressed={plan === p} onClick={() => setPlan(p)}>{p}</button>)}</div></div>
            <label className="block"><span className="mb-3 flex justify-between font-semibold"><span>Spend up to</span><span className="display text-xl tabular-nums">{money(budget)}</span></span>
              <input type="range" min={100} max={700} step={20} value={budget} onChange={(e) => setBudget(+e.target.value)} className="h-8 w-full accent-[var(--sea)]" /></label>
          </Reveal>
        </div>
        <div className="panel p-4 md:p-6">
          <ul className="grid gap-2">
            <>
              {items.map((p, i) => (
                <li key={p.id} className="enter flex items-center gap-4 rounded-2xl p-2 hover:bg-raise">
                  <LineImage line={{ image: p.photo }} size={60} /><span className="min-w-0 flex-1"><span className="block truncate font-semibold">{p.name}</span><span className="text-sm text-muted">{p.categoryName}</span></span><span className="font-semibold tabular-nums">{money(p.price)}</span>
                </li>
              ))}
            </>
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-line px-2 pt-5">
            <p className="display mr-auto text-2xl tabular-nums" aria-live="polite">{money(total)}</p>
            <button className="btn btn-line" onClick={() => setSeed((s) => s + 1)}><PiArrowsClockwise /> Shuffle</button>
            <button className="btn btn-sun" onClick={() => { items.forEach((p) => addToCart(p, { silent: true })); openPanel("cart"); }}>Add all {items.length}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
