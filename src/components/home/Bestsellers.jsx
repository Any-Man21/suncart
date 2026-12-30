"use client";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { bestsellers, categories } from "@/data/products";
import { Words } from "@/components/ui/Motion";
import ProductCard from "@/components/shop/ProductCard";

export default function Bestsellers() {
  const [tab, setTab] = useState("all");
  const list = bestsellers.filter((p) => tab === "all" || p.category === tab).slice(0, 8);
  return (
    <section className="wrap pt-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
        <Words text="Always first to go" className="h2" />
        <Link className="link font-semibold" href={tab === "all" ? "/products" : `/products?category=${tab}`}>See them all</Link>
      </div>
      <div className="no-bar mb-8 flex gap-2 overflow-x-auto" role="group" aria-label="Filter bestsellers">
        {[{ id: "all", name: "Everything" }, ...categories].map((c) => (
          <button key={c.id} aria-pressed={tab === c.id} onClick={() => setTab(c.id)} className="relative shrink-0 rounded-full px-4 py-2.5 font-medium transition-colors aria-pressed:text-bg">
            {tab === c.id && <span className="absolute inset-0 rounded-full bg-ink" />}
            <span className="relative">{c.name}</span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        <>
          {list.map((p, i) => (
            <div key={p.id} className="enter" style={{ animationDelay: `${i * 45}ms`, animationFillMode: "backwards" }}><ProductCard product={p} /></div>
          ))}
        </>
      </div>
    </section>
  );
}
