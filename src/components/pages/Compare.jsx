"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { PiX } from "react-icons/pi";
import { colors, getDetails, getProduct } from "@/data/products";
import { addToCart, compareStore, toggleCompare } from "@/lib/shop";
import { useStore } from "@/lib/store";
import { flyToBag } from "@/lib/fly";
import { Empty, Price, Stars } from "@/components/ui/Bits";
import PageHead from "@/components/ui/PageHead";

const rows = [
  ["Price", (p) => p.price, (p) => <Price product={p} />],
  ["Rating", (p) => p.rating, (p) => <Stars value={p.rating} count={p.reviews} />],
  ["Category", (p) => p.categoryName],
  ["Colour", (p) => p.color, (p) => <span className="flex items-center gap-2 capitalize"><span className="h-5 w-5 rounded-full border border-black/15" style={{ background: colors[p.color] }} />{p.color}</span>],
  ["Sizes", (p) => p.sizes?.join(", ") ?? "One size"],
  ["Materials", (p) => getDetails(p).materials],
  ["Care", (p) => getDetails(p).care],
  ["Availability", (p) => (!p.stock ? "Sold out" : p.stock < 5 ? `Only ${p.stock} left` : "In stock")],
];

export default function Compare() {
  const items = useStore(compareStore).map(getProduct).filter(Boolean);
  const [diff, setDiff] = useState(false);
  const shown = rows.filter(([, get]) => !diff || new Set(items.map(get)).size > 1);
  return (
    <>
      <PageHead title="Side by side" text="Up to four products at once." />
      <div className="wrap pt-6">
        {!items.length ? <Empty title="Nothing to compare yet" text="Use the scales button on any product."><Link className="btn btn-sun" href="/products">Shop everything</Link></Empty> : <>
          <div className="mb-5 flex items-center justify-between"><label className="flex items-center gap-3 font-semibold"><input type="checkbox" className="h-5 w-5 accent-[var(--sea)]" checked={diff} onChange={(e) => setDiff(e.target.checked)} />Only show differences</label><button className="link" onClick={() => compareStore.set([])}>Clear all</button></div>
          <div className="overflow-x-auto pb-4"><table className="w-full border-collapse text-left align-top" style={{ minWidth: `${8 + items.length * 13}rem` }}>
            <thead><tr><td className="w-32" />{items.map((p) => <th key={p.id} scope="col" data-product className="p-2 align-top font-normal"><div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-raise"><Image src={p.photo} alt="" fill sizes="280px" className="object-cover" /><button className="icon-btn !absolute right-2 top-2 !bg-surface" aria-label={`Remove ${p.name}`} onClick={() => toggleCompare(p)}><PiX /></button></div><Link className="mt-3 block text-lg font-semibold hover:underline" href={`/products/${p.slug}`}>{p.name}</Link><button className="btn btn-sm btn-sun mt-2" disabled={!p.stock} onClick={(e) => { if (addToCart(p)) flyToBag(e.currentTarget); }}>{p.stock ? "Add to bag" : "Sold out"}</button></th>)}</tr></thead>
            <tbody>{shown.map(([name, get, render]) => <tr key={name} className="border-t border-line"><th scope="row" className="py-4 pr-3 align-top font-semibold">{name}</th>{items.map((p) => <td key={p.id} className="px-3 py-4 align-top">{(render ?? get)(p)}</td>)}</tr>)}</tbody>
          </table></div></>}
      </div>
    </>
  );
}
