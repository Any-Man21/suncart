"use client";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { PiCheck } from "react-icons/pi";
import Prop from "@/components/ui/Prop";
import Waves from "@/components/ui/Waves";
import { CurrencySelect } from "./Panels";
import { ThemeToggle } from "./Header";

const columns = [
  ["Shop", [["/products", "All products"], ["/collections", "Collections"], ["/products?fresh=1&sort=newest", "New in"], ["/deals", "Deals"], ["/studio", "Shade studio"], ["/lookbook", "Lookbook"]]],
  ["Help", [["/track", "Track order"], ["/help/delivery", "Delivery"], ["/help/returns", "Returns"], ["/help/sizes", "Size guide"], ["/faq", "Questions"], ["/contact", "Contact"]]],
  ["SunCart", [["/about", "About us"], ["/journal", "Journal"], ["/account", "Account"], ["/wishlist", "Wishlist"], ["/help/privacy", "Privacy"]]],
];

function Newsletter() {
  const [state, setState] = useState("idle");
  if (state === "done") {
    return <p role="status" className="enter flex items-center gap-3 rounded-full bg-sun px-6 py-3.5 font-semibold text-on-sun"><PiCheck /> You&apos;re in. Use SUNNY10 for 10% off.</p>;
  }
  return (
    <form className="flex w-full max-w-md gap-2 rounded-full bg-white/12 p-1.5" onSubmit={(e) => { e.preventDefault(); setState("done"); }}>
      <input required type="email" name="email" autoComplete="email" aria-label="Email address" placeholder="Email address" className="min-w-0 flex-1 rounded-full bg-transparent px-4 text-white placeholder:text-white/75" />
      <button className="btn btn-sun">Get 10% off</button>
    </form>
  );
}

export default function Footer() {
  return (
    <footer className="mt-24">
      <div className="live relative overflow-hidden pt-10 [container-type:inline-size]">
        <div className="sail absolute bottom-9 left-0 w-24" aria-hidden><Prop name="ring" className="!static w-24" /></div>
        <Prop name="ball" className="bottom-14 right-[14%] w-12" bounce />
        <Waves color="#07536a" height={90} />
      </div>
      <div className="bg-[#07536a] text-white">
        <div className="wrap grid gap-12 pb-12 pt-10 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className="h2 max-w-lg">First in the water?</h2>
            <p className="mb-6 mt-3 max-w-md text-white/85">New arrivals and beach-day ideas, about twice a month. Your first order gets 10% off.</p>
            <Newsletter />
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map(([title, items]) => (
              <nav key={title} aria-label={title}><h3 className="mb-3 text-base">{title}</h3><ul className="grid gap-2 text-white/85">{items.map(([h, n]) => <li key={h}><Link className="hover:text-sun hover:underline" href={h}>{n}</Link></li>)}</ul></nav>
            ))}
          </div>
        </div>
        <div className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-white/20 py-6 text-sm text-white/85">
          <p>A demonstration store. Nothing is charged or shipped. Photos from Unsplash.</p>
          <div className="flex items-center gap-3"><CurrencySelect /><ThemeToggle /></div>
        </div>
      </div>
    </footer>
  );
}
