"use client";
import { looks } from "@/data/content";
import { pick } from "@/data/products";
import { addToCart, openPanel, useMoney } from "@/lib/shop";
import { LineImage } from "@/components/layout/Panels";
import Look from "@/components/shop/Look";
import PageHead from "@/components/ui/PageHead";
import { Reveal, Words } from "@/components/ui/Motion";

export default function Lookbook() {
  const money = useMoney();
  return (
    <>
      <PageHead title="Six scenes from one long summer" text="Tap a point to shop something similar, or take the whole scene home." />
      <div className="wrap grid gap-24 pt-12 md:gap-32">
        {looks.map((look, i) => {
          const items = pick(...look.spots.map((s) => s[2]));
          const ready = items.filter((p) => p.stock);
          return (
            <section key={look.id} className="grid items-center gap-8 md:grid-cols-12 md:gap-12">
              <Reveal className={`md:col-span-7 ${i % 2 ? "md:order-2 md:col-start-6" : ""}`}><Look look={look} className={i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"} /></Reveal>
              <div className={`md:col-span-5 ${i % 2 ? "md:col-span-4 md:row-start-1" : ""}`}>
                <Words text={look.title} className="h2" />
                <Reveal delay={0.1}><p className="mt-4 text-lg text-muted">{look.text}</p><ul className="my-6 grid gap-2">{items.map((p) => <li key={p.id} className="flex items-center gap-3"><LineImage line={{ image: p.photo }} size={44} /><span className="flex-1 font-medium">{p.name}</span><span className="tabular-nums">{p.stock ? money(p.price) : "Sold out"}</span></li>)}</ul><button className="btn btn-sun" onClick={() => { ready.forEach((p) => addToCart(p, { silent: true })); openPanel("cart"); }}>Add the scene, {money(ready.reduce((n, p) => n + p.price, 0))}</button></Reveal>
              </div>
            </section>
          );
        })}
      </div>
    </>
  );
}
