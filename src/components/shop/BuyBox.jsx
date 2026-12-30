"use client";
import { useState } from "react";
import { PiBell, PiHandbag, PiLightning, PiRuler } from "react-icons/pi";
import { useRouter } from "next/navigation";
import { addToCart, alertsStore, closePanel, openPanel, openQuick, toggleAlert, toast } from "@/lib/shop";
import { useStore } from "@/lib/store";
import { flyToBag } from "@/lib/fly";
import { Quantity } from "@/components/ui/Bits";
import { CompareButton, WishButton } from "./ProductCard";

export default function BuyBox({ product }) {
  const [size, setSize] = useState(null);
  const [qty, setQty] = useState(1);
  const [missing, setMissing] = useState(false);
  const alerted = useStore(alertsStore).includes(product.id);
  const router = useRouter();

  const add = (e) => {
    if (product.sizes && !size) {
      setMissing(true);
      return false;
    }
    flyToBag(e.currentTarget);
    return addToCart(product, { size, qty });
  };

  return (
    <div className="grid gap-5">
      {product.sizes && (
        <fieldset>
          <div className="mb-2 flex items-center justify-between">
            <legend className="float-left font-semibold">{size ? `Size ${size}` : "Choose a size"}</legend>
            <button type="button" className="link inline-flex items-center gap-1.5 text-sm" onClick={() => openPanel("sizes")}><PiRuler /> Size guide</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button key={s} type="button" className="chip min-w-14" aria-pressed={size === s} onClick={() => { setSize(s); setMissing(false); }}>{s}</button>
            ))}
          </div>
          <p role="alert" className="mt-2 min-h-5 text-sm font-semibold text-coral">{missing && "Pick a size first."}</p>
        </fieldset>
      )}
      {product.stock ? (
        <>
          <p className="flex items-center gap-2 text-sm">
            <span className={`h-2.5 w-2.5 rounded-full ${product.stock < 5 ? "bg-coral" : "bg-[#2f9468]"}`} />
            {product.stock < 5 ? `Only ${product.stock} left` : "In stock, leaves within a day"}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Quantity value={qty} onChange={setQty} max={product.stock} />
            <button className="btn btn-sun min-w-44 flex-1" onClick={add}><PiHandbag /> Add to bag</button>
            <WishButton product={product} className="bg-raise" />
            <CompareButton product={product} className="bg-raise" />
          </div>
          <button className="btn btn-line" onClick={(e) => { if (add(e)) { openQuick(null); closePanel(); router.push("/checkout"); } }}><PiLightning /> Buy now</button>
        </>
      ) : (
        <div className="flex flex-wrap gap-3">
          <button className="btn btn-ink flex-1" aria-pressed={alerted} onClick={() => toggleAlert(product)}><PiBell /> {alerted ? "Reminder is on" : "Tell me when it's back"}</button>
          <WishButton product={product} className="bg-raise" />
          <CompareButton product={product} className="bg-raise" />
        </div>
      )}
    </div>
  );
}

export async function share(product) {
  const data = { title: product.name, url: `${location.origin}/products/${product.slug}` };
  try {
    if (navigator.share) await navigator.share(data);
    else {
      await navigator.clipboard.writeText(data.url);
      toast("Link copied");
    }
  } catch {
    // The person closed the share sheet.
  }
}
