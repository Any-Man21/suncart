"use client";
import Image from "next/image";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { PiCaretDown, PiCheck, PiFunnel, PiGridFour, PiRows, PiX } from "react-icons/pi";
import { categories, colors, filterProducts, getCategory, products } from "@/data/products";
import { useMoney } from "@/lib/shop";
import { useMedia } from "@/lib/store";
import { Empty } from "@/components/ui/Bits";
import PageHead from "@/components/ui/PageHead";
import Sheet from "@/components/ui/Sheet";
import ProductCard from "./ProductCard";

const PAGE = 16;
const TOP = Math.max(...products.map((p) => p.price));
const list = (params, key) => params.get(key)?.split(",").filter(Boolean) ?? [];

function Group({ title, children, open = true }) {
  return (
    <details open={open} className="group border-b border-line py-4">
      <summary className="flex items-center justify-between py-1 font-semibold">{title}<PiCaretDown className="transition-transform group-open:rotate-180" /></summary>
      <div className="pt-3">{children}</div>
    </details>
  );
}

function Tick({ on, onChange, children }) {
  return (
    <label className="flex min-h-10 items-center gap-3">
      <input type="checkbox" checked={on} onChange={onChange} className="peer sr-only" />
      <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md border-[1.5px] border-muted text-transparent transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sea"><PiCheck /></span>
      <span className="flex flex-1 justify-between gap-2">{children}</span>
    </label>
  );
}

function PriceFilter({ value, onCommit }) {
  const [draft, setDraft] = useState(value);
  const money = useMoney();
  const commit = () => onCommit(draft >= TOP ? null : draft);
  return (
    <label className="block"><span className="mb-1 flex justify-between text-sm"><span>Up to</span><strong className="tabular-nums">{money(draft)}</strong></span>
      <input type="range" min={10} max={TOP} value={draft} onChange={(e) => setDraft(+e.target.value)} onPointerUp={commit} onKeyUp={commit} onBlur={commit} className="h-8 w-full accent-[var(--sea)]" /></label>
  );
}

export default function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const path = usePathname();
  const wide = useMedia("(min-width: 1024px)");
  const [drawer, setDrawer] = useState(false);

  const f = {
    q: params.get("q") ?? "", category: list(params, "category"), color: list(params, "color"), size: list(params, "size"),
    max: params.get("max") ? +params.get("max") : null, rating: +(params.get("rating") ?? 0),
    sale: params.has("sale"), stock: params.has("stock"), fresh: params.has("fresh"), sort: params.get("sort") ?? "featured",
  };
  const rows = params.get("view") === "list";
  const page = Math.max(1, +(params.get("page") ?? 1));
  const found = filterProducts(f);
  const shown = found.slice(0, page * PAGE);

  // Filters live in the address bar, so a filtered view can be shared or bookmarked.
  const update = (patch, keepPage = false) => {
    const next = new URLSearchParams(params);
    for (const [k, v] of Object.entries(patch)) {
      const value = Array.isArray(v) ? v.join(",") : v === true ? "1" : v;
      if (value) next.set(k, value);
      else next.delete(k);
    }
    if (!keepPage) next.delete("page");
    router.replace(`${path}${next.size ? `?${next}` : ""}`, { scroll: false });
  };
  const toggle = (key, value) => update({ [key]: f[key].includes(value) ? f[key].filter((x) => x !== value) : [...f[key], value] });
  const countIf = (patch) => filterProducts({ ...f, ...patch }).length;

  const active = [
    f.q && [`"${f.q}"`, () => update({ q: null })],
    ...f.category.map((c) => [getCategory(c)?.name ?? c, () => toggle("category", c)]),
    ...f.color.map((c) => [c[0].toUpperCase() + c.slice(1), () => toggle("color", c)]),
    ...f.size.map((s) => [`Size ${s}`, () => toggle("size", s)]),
    f.max != null && [`Up to $${f.max}`, () => update({ max: null })],
    f.rating > 0 && [`${f.rating} stars and up`, () => update({ rating: null })],
    f.sale && ["On sale", () => update({ sale: null })],
    f.stock && ["In stock", () => update({ stock: null })],
    f.fresh && ["New in", () => update({ fresh: null })],
  ].filter(Boolean);
  const clear = () => router.replace(path, { scroll: false });

  const sizes = [...new Set(categories.filter((c) => !f.category.length || f.category.includes(c.id)).flatMap((c) => products.find((p) => p.category === c.id).sizes ?? []))];
  const only = f.category.length === 1 && !f.q ? getCategory(f.category[0]) : null;
  const title = f.q ? `Results for "${f.q}"` : only ? only.name : f.sale ? "On sale" : f.fresh ? "New in" : "Everything under the sun";

  const filters = (
    <div>
      <Group title="Category">{categories.map((c) => <Tick key={c.id} on={f.category.includes(c.id)} onChange={() => toggle("category", c.id)}>{c.name}<span className="text-muted">{countIf({ category: [c.id] })}</span></Tick>)}</Group>
      <Group title="Colour">
        <div className="flex flex-wrap gap-1.5">
          {Object.entries(colors).map(([name, hex]) => {
            const on = f.color.includes(name);
            return <button key={name} aria-pressed={on} aria-label={name} title={name} onClick={() => toggle("color", name)} className={`grid h-10 w-10 place-items-center rounded-full border-2 transition ${on ? "scale-105 border-ink" : "border-transparent hover:border-line"}`}><span className="grid h-7 w-7 place-items-center rounded-full border border-black/15" style={{ background: hex }}>{on && <PiCheck className="pop" style={{ color: ["white", "yellow", "natural", "gold", "orange", "pink"].includes(name) ? "#062a38" : "#fff" }} />}</span></button>;
          })}
        </div>
      </Group>
      <Group title="Price"><PriceFilter key={f.max} value={f.max ?? TOP} onCommit={(v) => v !== f.max && update({ max: v })} /></Group>
      {sizes.length > 0 && <Group title="Size" open={f.size.length > 0 || !!only}><div className="flex flex-wrap gap-1.5">{sizes.map((s) => <button key={s} className="chip !min-h-10 !px-3" aria-pressed={f.size.includes(s)} onClick={() => toggle("size", s)}>{s}</button>)}</div></Group>}
      <Group title="Rating"><div className="flex flex-wrap gap-1.5">{[4, 4.5, 4.8].map((r) => <button key={r} className="chip !min-h-10" aria-pressed={f.rating === r} onClick={() => update({ rating: f.rating === r ? null : r })}>{r}+</button>)}</div></Group>
      <Group title="Show only">
        <Tick on={f.stock} onChange={() => update({ stock: !f.stock })}>In stock</Tick><Tick on={f.sale} onChange={() => update({ sale: !f.sale })}>On sale</Tick><Tick on={f.fresh} onChange={() => update({ fresh: !f.fresh })}>New in</Tick>
      </Group>
    </div>
  );

  return (
    <>
      <PageHead key={title} title={title} text={only?.blurb ?? (f.q ? `${found.length} products match your search.` : `${products.length} things for the beach, the boat and the walk home.`)} />
      <div className="wrap pt-6">
        <div className="no-bar mb-8 flex gap-3 overflow-x-auto pb-1" role="group" aria-label="Categories">
          {categories.map((c) => (
            <button key={c.id} aria-pressed={f.category.includes(c.id)} onClick={() => update({ category: f.category.length === 1 && f.category[0] === c.id ? [] : [c.id], size: null })} className="group flex shrink-0 items-center gap-3 rounded-full bg-surface py-1.5 pl-1.5 pr-5 font-semibold transition-colors aria-pressed:bg-ink aria-pressed:text-bg">
              <span className="relative h-11 w-11 overflow-hidden rounded-full"><Image src={c.photo} alt="" fill sizes="44px" className="object-cover transition-transform duration-500 group-hover:scale-125" /></span>{c.name}
            </button>
          ))}
        </div>
        <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
          {wide && <aside aria-label="Filters" className="no-bar sticky top-24 max-h-[calc(100dvh-7rem)] self-start overflow-y-auto pr-2">{filters}</aside>}
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <p className="mr-auto font-semibold" role="status">{found.length} {found.length === 1 ? "product" : "products"}</p>
              <button className="btn btn-sm btn-line lg:!hidden" onClick={() => setDrawer(true)}><PiFunnel /> Filters{active.length > 0 && ` (${active.length})`}</button>
              <label><span className="sr-only">Sort by</span>
                <select className="field !min-h-10 !w-auto !py-1.5" value={f.sort} onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}>
                  <option value="featured">Most popular</option><option value="newest">Newest</option><option value="price-low">Price, low to high</option><option value="price-high">Price, high to low</option><option value="rating">Best rated</option>
                </select></label>
              <div className="hidden sm:flex" role="group" aria-label="Layout">
                <button className={`icon-btn ${rows ? "" : "bg-raise"}`} aria-pressed={!rows} aria-label="Grid" onClick={() => update({ view: null }, true)}><PiGridFour /></button>
                <button className={`icon-btn ${rows ? "bg-raise" : ""}`} aria-pressed={rows} aria-label="List" onClick={() => update({ view: "list" }, true)}><PiRows /></button>
              </div>
            </div>
            {active.length > 0 && (
              <div className="mb-6 flex flex-wrap items-center gap-2">
                <>{active.map(([label, remove]) => <button key={label} className="enter chip !min-h-9 bg-surface" onClick={remove} aria-label={`Remove filter ${label}`}>{label}<PiX /></button>)}</>
                <button className="link ml-1 text-sm font-semibold" onClick={clear}>Clear all</button>
              </div>
            )}
            {found.length === 0 ? (
              <Empty title="Nothing matches all of that" text="Take a filter off, or start again."><button className="btn btn-sun" onClick={clear}>Clear filters</button></Empty>
            ) : (
              <div className={rows ? "grid gap-4" : "grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6"}>
                <>
                  {shown.map((p, i) => <div key={p.id} className="enter" style={{ animationDelay: `${(i % 16) * 35}ms`, animationFillMode: "backwards" }}><ProductCard product={p} list={rows} eager={i < 3} /></div>)}
                </>
              </div>
            )}
            {found.length > 0 && (
              <div className="mt-14 grid justify-items-center gap-4">
                <p className="text-sm text-muted">Showing {shown.length} of {found.length}</p>
                <div className="h-1.5 w-52 overflow-hidden rounded-full bg-raise"><div className="grow h-full origin-left bg-sun" style={{ transform: `scaleX(${shown.length / found.length})` }} /></div>
                {shown.length < found.length && <button className="btn btn-ink" onClick={() => update({ page: page + 1 }, true)}>Show more</button>}
              </div>
            )}
          </div>
        </div>
      </div>
      <Sheet open={drawer && !wide} onClose={() => setDrawer(false)} side="left" title="Filters">
        <div className="flex-1 overflow-y-auto px-6">{!wide && filters}</div>
        <div className="flex gap-3 p-5"><button className="btn btn-line" onClick={clear}>Clear</button><button className="btn btn-sun flex-1" onClick={() => setDrawer(false)}>Show {found.length}</button></div>
      </Sheet>
    </>
  );
}
