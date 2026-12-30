"use client";
import { PiMinus, PiPlus, PiStar, PiStarFill } from "react-icons/pi";
import { useMoney } from "@/lib/shop";

export function Stars({ value, count, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-sm ${className}`}>
      <span className="relative inline-flex" aria-hidden>
        <span className="flex text-muted/50">{[0, 1, 2, 3, 4].map((i) => <PiStar key={i} />)}</span>
        <span className="absolute inset-0 flex overflow-hidden text-[#e39a00] dark:text-sun" style={{ width: `${(value / 5) * 100}%` }}>{[0, 1, 2, 3, 4].map((i) => <PiStarFill key={i} className="shrink-0" />)}</span>
      </span>
      <span className="sr-only">Rated {value} out of 5.</span>
      <span aria-hidden className="tabular-nums">{value.toFixed(1)}</span>
      {count != null && <span className="text-muted">({count})</span>}
    </span>
  );
}

export function Price({ product, className = "" }) {
  const money = useMoney();
  return (
    <span className={`inline-flex items-baseline gap-2 tabular-nums ${className}`}>
      <span className={`font-semibold ${product.sale ? "text-coral" : ""}`}>{money(product.price)}</span>
      {product.sale > 0 && <s className="text-[0.85em] text-muted">{money(product.was)}</s>}
    </span>
  );
}

export function Quantity({ value, onChange, max = 99, min = 1, label = "Quantity" }) {
  return (
    <div className="inline-flex items-center rounded-full border-[1.5px] border-line" role="group" aria-label={label}>
      <button type="button" className="icon-btn !h-10 !w-10 !text-base disabled:opacity-30" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="One fewer"><PiMinus /></button>
      <span key={value} className="pop min-w-6 text-center font-semibold tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className="icon-btn !h-10 !w-10 !text-base disabled:opacity-30" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="One more"><PiPlus /></button>
    </div>
  );
}

export function Empty({ title, text, children }) {
  return (
    <div className="mx-auto grid max-w-md justify-items-center gap-3 py-20 text-center">
      <div className="relative mb-4 h-24 w-40 overflow-hidden" aria-hidden>
        <div className="bob absolute left-1/2 top-3 -ml-8 h-16 w-16 rounded-full bg-sun" />
        <div className="absolute inset-x-0 bottom-0 h-9 rounded-b-3xl bg-sea" />
      </div>
      <h2 className="h3">{title}</h2>
      <p className="text-muted">{text}</p>
      <div className="mt-3 flex flex-wrap justify-center gap-3">{children}</div>
    </div>
  );
}
