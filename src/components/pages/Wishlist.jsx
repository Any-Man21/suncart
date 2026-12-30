"use client";
import Link from "@/components/ui/Link";
import { bestsellers, getProduct } from "@/data/products";
import { addToCart, openPanel, wishStore } from "@/lib/shop";
import { useStore } from "@/lib/store";
import { Empty } from "@/components/ui/Bits";
import PageHead from "@/components/ui/PageHead";
import ProductCard from "@/components/shop/ProductCard";
import Rail from "@/components/shop/Rail";

export default function Wishlist() {
  const items = useStore(wishStore).map(getProduct).filter(Boolean);
  const ready = items.filter((p) => p.stock);
  return (
    <>
      <PageHead title="Saved for a sunny day" text={items.length ? `${items.length} saved on this device.` : "Things you like, kept in one place."}>{ready.length > 0 && <button className="btn btn-ink" onClick={() => { ready.forEach((p) => addToCart(p, { silent: true })); openPanel("cart"); }}>Add all to bag</button>}</PageHead>
      <div className="wrap pt-6">
        {items.length ? <ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4"><>{items.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}</></ul>
          : <Empty title="Nothing saved yet" text="Tap the heart on anything you like."><Link className="btn btn-sun" href="/products">Find something</Link></Empty>}
      </div>
      <Rail className="pt-24" title="Popular right now" products={bestsellers.slice(8, 18)} />
    </>
  );
}
