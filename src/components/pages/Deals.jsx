"use client";
import { onSale } from "@/data/products";
import { promos } from "@/lib/pricing";
import { applyPromo, toast } from "@/lib/shop";
import DailyDeal from "@/components/home/DailyDeal";
import ProductCard from "@/components/shop/ProductCard";
import PageHead from "@/components/ui/PageHead";
import { Reveal, Words } from "@/components/ui/Motion";

const paint = ["bg-sun text-on-sun", "bg-[#07536a] text-white", "bg-[#ffb7c2] text-on-sun"];

export default function Deals() {
  return (
    <>
      <PageHead title="Low tide, low prices" text={`${onSale.length} things marked down, and three codes that work on everything.`} />
      <section className="wrap grid gap-4 pt-10 md:grid-cols-3">
        {Object.entries(promos).map(([code, p], i) => (
          <Reveal key={code} delay={i * 0.1}><button onClick={() => toast(applyPromo(code) ?? `${code} is on your bag`)} className={`w-full rounded-[24px] p-7 text-left ${paint[i]}`}><span className="display block text-3xl">{code}</span><span className="mt-1 block">{p.label}</span><span className="mt-6 block font-semibold underline underline-offset-4">Use this code</span></button></Reveal>
        ))}
      </section>
      <DailyDeal />
      <section className="wrap pt-20"><Words text="Everything on sale" className="h2 mb-8" /><ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">{onSale.map((p, i) => <Reveal as="li" key={p.id} delay={(i % 4) * 0.06}><ProductCard product={p} /></Reveal>)}</ul></section>
    </>
  );
}
