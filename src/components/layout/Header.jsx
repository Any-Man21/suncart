"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PiCaretDown, PiHandbag, PiHeart, PiList, PiMagnifyingGlass, PiMoonStars, PiSun, PiUser } from "react-icons/pi";
import { categories } from "@/data/products";
import { openPanel, useCart, wishStore } from "@/lib/shop";
import { useScroll } from "@/lib/scroll";
import { useStore } from "@/lib/store";
import { toggleTheme, useTheme } from "@/lib/theme";

export const links = [
  ["/collections", "Collections"],
  ["/studio", "Shade studio"],
  ["/lookbook", "Lookbook"],
  ["/deals", "Deals"],
  ["/journal", "Journal"],
];

export function Logo() {
  return (
    <Link href="/" className="group flex items-center gap-2.5" aria-label="SunCart home">
      <span className="relative block h-8 w-8 overflow-hidden rounded-full bg-sea" aria-hidden>
        <span className="absolute left-1/2 top-1 h-5 w-5 -translate-x-1/2 rounded-full bg-sun transition-transform duration-500 group-hover:-translate-y-0.5" />
        <span className="absolute inset-x-0 bottom-0 h-3.5 bg-sea" />
      </span>
      <span className="display text-xl">SunCart</span>
    </Link>
  );
}

function Badge({ n }) {
  if (!n) return null;
  return <span key={n} className="pop absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-sun px-1 text-xs font-bold text-on-sun">{n}</span>;
}

export function ThemeToggle({ className = "" }) {
  const dark = useTheme() === "dark";
  return (
    <button className={`icon-btn ${className}`} onClick={toggleTheme} aria-label={dark ? "Switch to day" : "Switch to night"}>
      {dark ? <PiMoonStars key="n" className="pop" /> : <PiSun key="d" className="pop" />}
    </button>
  );
}

function MegaMenu() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(categories[0]);
  return (
    <div className="static" onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)} onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button className="flex items-center gap-1 rounded-full px-3 py-2.5 font-medium hover:bg-ink/10" aria-expanded={open} aria-controls="mega" onClick={() => setOpen((o) => !o)}>
        Shop <PiCaretDown className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
      </button>
      <div id="mega" inert={!open} className={`absolute inset-x-0 top-full pt-2 transition duration-300 ${open ? "" : "pointer-events-none -translate-y-2 opacity-0"}`}>
        <div className="grid grid-cols-[1fr_1fr_1.3fr] gap-6 rounded-[28px] bg-surface p-5 shadow-lift" onClick={(e) => e.target.closest("a") && setOpen(false)}>
          <ul className="col-span-2 grid grid-cols-2 content-start gap-1">
            {categories.map((c) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} onPointerEnter={() => setActive(c)} onFocus={() => setActive(c)} className="flex items-center justify-between rounded-2xl px-4 py-3 hover:bg-raise">
                  <span className="display text-xl">{c.name}</span><span className="text-sm text-muted">{c.count}</span>
                </Link>
              </li>
            ))}
            <li className="col-span-2 mt-2 flex flex-wrap gap-2 px-4">
              <Link className="chip" href="/products">All products</Link>
              <Link className="chip" href="/products?fresh=1&sort=newest">New in</Link>
              <Link className="chip" href="/products?sale=1">On sale</Link>
            </li>
          </ul>
          <Link href={`/products?category=${active.id}`} className="relative block min-h-72 overflow-hidden rounded-[20px]" tabIndex={-1} aria-hidden>
            {open && <Image key={active.id} src={active.photo} alt="" fill sizes="420px" className="page-in object-cover" />}
            <span className="absolute inset-x-0 bottom-0 shade p-5 pt-16 text-white">{active.blurb}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const path = usePathname();
  const [hidden, setHidden] = useState(false);
  const [top, setTop] = useState(true);
  const { totals } = useCart();
  const wishes = useStore(wishStore).length;

  useScroll((y, before) => {
    setTop(y < 24);
    if (Math.abs(y - before) > 4) setHidden(y > before && y > 260);
  });

  useEffect(() => {
    const onKey = (e) => {
      const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        openPanel("search");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 pt-3 transition-transform duration-300 focus-within:translate-y-0 ${hidden ? "-translate-y-28" : ""}`}>
      <div className="wrap relative">
        <div className={`flex h-16 items-center justify-between gap-2 rounded-full pl-5 pr-2.5 transition-colors duration-300 ${top ? "bg-surface/85" : "bg-surface shadow-lift"}`}>
          <Logo />
          <nav aria-label="Main" className="hidden items-center lg:flex">
            <MegaMenu />
            {links.map(([href, name]) => (
              <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined} className="rounded-full px-3 py-2.5 font-medium transition-colors hover:bg-ink/10 aria-[current=page]:bg-ink aria-[current=page]:text-bg">{name}</Link>
            ))}
          </nav>
          <div className="flex items-center">
            <button className="icon-btn" onClick={() => openPanel("search")} aria-label="Search" aria-keyshortcuts="Control+K"><PiMagnifyingGlass /></button>
            <ThemeToggle />
            <Link className="icon-btn !hidden sm:!grid" href="/account" aria-label="Account"><PiUser /></Link>
            <Link className="icon-btn !hidden sm:!grid" href="/wishlist" aria-label={`Wishlist, ${wishes} saved`}><PiHeart /><Badge n={wishes} /></Link>
            <button data-bag className="icon-btn" onClick={() => openPanel("cart")} aria-label={`Bag, ${totals.count} items`}><PiHandbag /><Badge n={totals.count} /></button>
            <button className="icon-btn lg:!hidden" onClick={() => openPanel("menu")} aria-label="Menu"><PiList /></button>
          </div>
        </div>
        <div className="read-bar absolute inset-x-8 -bottom-1 h-[3px] rounded-full bg-sun" aria-hidden />
      </div>
    </header>
  );
}
