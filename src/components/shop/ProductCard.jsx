"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { PiEye, PiHandbag, PiHeart, PiHeartFill, PiScales, PiStarFill } from "react-icons/pi";
import { addToCart, compareStore, openQuick, toggleCompare, toggleWish, wishStore } from "@/lib/shop";
import { useStore } from "@/lib/store";
import { flyToBag } from "@/lib/fly";
import { Price, Stars } from "@/components/ui/Bits";

export function WishButton({ product, className = "" }) {
  const on = useStore(wishStore).includes(product.id);
  return (
    <button className={`icon-btn ${className}`} aria-pressed={on} aria-label={`${on ? "Remove" : "Save"} ${product.name}`} onClick={() => toggleWish(product)}>
      {on ? <PiHeartFill key="on" className="pop text-coral" /> : <PiHeart />}
    </button>
  );
}

export function CompareButton({ product, className = "" }) {
  const on = useStore(compareStore).includes(product.id);
  return (
    <button className={`icon-btn ${on ? "!bg-sun !text-on-sun" : ""} ${className}`} aria-pressed={on} aria-label={`Compare ${product.name}`} onClick={() => toggleCompare(product)}>
      <PiScales />
    </button>
  );
}

function Flags({ product }) {
  const flag = !product.stock ? "Sold out" : product.sale ? `Save ${product.sale}%` : product.isNew ? "New" : product.stock < 5 ? `Last ${product.stock}` : null;
  if (!flag) return null;
  return <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-sm font-semibold ${product.sale && product.stock ? "bg-sun text-on-sun" : "bg-surface text-ink"}`}>{flag}</span>;
}

export default function ProductCard({ product, list = false, eager = false }) {
  const add = (e) => {
    if (addToCart(product)) flyToBag(e.currentTarget);
  };
  const tools = "bg-surface/95 text-ink shadow-sm hover:!bg-sun hover:!text-on-sun";
  const photo = (
    <Link href={`/products/${product.slug}`} tabIndex={-1} aria-hidden className="absolute inset-0 overflow-hidden rounded-[22px] bg-raise">
      <Image src={product.photo} alt="" fill loading={eager ? "eager" : "lazy"} sizes="(max-width: 640px) 48vw, (max-width: 1100px) 32vw, 24vw" className={`object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${product.stock ? "" : "opacity-60 grayscale"}`} />
    </Link>
  );
  const buy = (
    <button className="btn btn-sm btn-ink" onClick={product.stock ? add : () => openQuick(product.id)}>
      <PiHandbag /> {product.stock ? "Add to bag" : "See options"}
    </button>
  );

  if (list) {
    return (
      <article data-product className="group panel flex gap-5 p-3 sm:gap-7">
        <div className="relative aspect-[4/5] w-32 shrink-0 sm:w-44">{photo}<Flags product={product} /></div>
        <div className="flex min-w-0 flex-1 flex-col py-2 pr-2">
          <p className="text-sm text-muted">{product.categoryName}</p>
          <h3 className="h3"><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
          <Stars value={product.rating} count={product.reviews} className="mt-1" />
          <p className="mt-2 hidden max-w-prose text-muted sm:block">{product.blurb}</p>
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-3">
            <Price product={product} className="mr-2 text-lg" />{buy}<WishButton product={product} /><CompareButton product={product} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article data-product className="group">
      <div className="relative aspect-[4/5]">
        {photo}
        <Flags product={product} />
        <div className="absolute right-3 top-3 grid gap-2">
          <WishButton product={product} className={tools} />
          <div className="hidden gap-2 opacity-0 transition duration-300 group-focus-within:opacity-100 group-hover:opacity-100 md:grid">
            <button className={`icon-btn ${tools}`} aria-label={`Quick look at ${product.name}`} onClick={() => openQuick(product.id)}><PiEye /></button>
            <CompareButton product={product} className={tools} />
          </div>
        </div>
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-3 opacity-0 transition duration-400 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100 md:block [&>button]:w-full">{buy}</div>
      </div>
      <div className="mt-3 flex items-start justify-between gap-2 px-1">
        <div className="min-w-0">
          <h3 className="font-sans text-base font-semibold leading-snug tracking-normal"><Link href={`/products/${product.slug}`} className="hover:underline">{product.name}</Link></h3>
          <Price product={product} />
        </div>
        <button className="icon-btn shrink-0 bg-raise md:hidden" aria-label={product.stock ? `Add ${product.name} to bag` : `Look at ${product.name}`} onClick={product.stock ? add : () => openQuick(product.id)}><PiHandbag /></button>
        <span className="mt-0.5 hidden shrink-0 items-center gap-1 text-sm lg:flex" aria-label={`Rated ${product.rating} out of 5`}><PiStarFill className="text-[#e39a00] dark:text-sun" />{product.rating.toFixed(1)}</span>
      </div>
    </article>
  );
}
