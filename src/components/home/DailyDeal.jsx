"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { PiHandbag } from "react-icons/pi";
import { onSale } from "@/data/products";
import { addToCart } from "@/lib/shop";
import { flyToBag } from "@/lib/fly";
import { useDay, useNow } from "@/lib/store";
import { Reveal, Words } from "@/components/ui/Motion";
import { Price, Stars } from "@/components/ui/Bits";

const pool = onSale.filter((p) => p.stock);

export function Countdown() {
  const now = useNow();
  const midnight = new Date(now || 0);
  midnight.setHours(24, 0, 0, 0);
  const left = now ? Math.max(0, Math.floor((midnight - now) / 1000)) : 0;
  const parts = [["hours", Math.floor(left / 3600)], ["minutes", Math.floor(left / 60) % 60], ["seconds", left % 60]];
  return (
    <div className="flex gap-2.5" role="timer" aria-label="Time until the deal changes">
      {parts.map(([name, n]) => (
        <div key={name} className="w-20 rounded-2xl bg-on-sun py-3 text-center text-white">
          <span className="display relative block h-9 overflow-hidden text-3xl tabular-nums">
            <span key={n} className="tick block">{String(n).padStart(2, "0")}</span>
          </span>
          <span className="text-sm">{name}</span>
        </div>
      ))}
    </div>
  );
}

export default function DailyDeal() {
  const product = pool[useDay() % pool.length];
  return (
    <section className="wrap pt-20">
      <div data-product className="grid overflow-hidden rounded-[32px] bg-sun text-on-sun md:grid-cols-2">
        <div className="relative min-h-72 overflow-hidden md:min-h-[28rem]">
          <Image key={product.id} src={product.photo} alt={product.name} fill sizes="(max-width: 768px) 95vw, 50vw" className="slide-photo object-cover" />
        </div>
        <div className="flex flex-col justify-center gap-5 p-7 md:p-10">
          <Words text="Today only" className="h2" />
          <Reveal delay={0.1} className="grid gap-4">
            <h3 className="h3">{product.name}</h3>
            <p className="max-w-sm text-lg">{product.blurb}</p>
            <Stars value={product.rating} count={product.reviews} className="[&_*]:!text-on-sun" />
            <p className="flex items-center gap-4 text-3xl"><Price product={product} className="[&_*]:!text-on-sun" /></p>
            <Countdown />
            <div className="mt-2 flex flex-wrap gap-3">
              <button className="btn bg-on-sun text-white [--fill:#0b6f89]" onClick={(e) => { if (addToCart(product)) flyToBag(e.currentTarget); }}><PiHandbag /> Add to bag</button>
              <Link className="btn border-[1.5px] border-on-sun/40 [--fill:#ffdc74]" href="/deals">All deals</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
