"use client";
import { useEffect, useRef } from "react";
import { calmMotion } from "@/lib/motion";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { categories, products } from "@/data/products";
import { looks, stores } from "@/data/content";
import Sea from "@/components/three/Sea";
import { Reveal, Words } from "@/components/ui/Motion";


function Count({ to }) {
  const ref = useRef(null);
  useEffect(() => {
    if (calmMotion()) return;
    const el = ref.current;
    let raf;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const k = Math.min(1, (now - start) / 1200);
        el.textContent = Math.round(to * (1 - (1 - k) ** 3));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to]);
  return <span ref={ref} className="tabular-nums">{to}</span>;
}

const values = [["Buy it once", "We'd rather sell you one good hat than four that crack by August. Care notes come with everything."], ["Show the real thing", "Every product has its own photograph. What you see on the page is what we mean."], ["Make returning easy", "Sixty days, no forms to print. If it isn't right, it isn't yours."]];

export default function About() {
  return (
    <>
      <section className="relative h-[70svh] min-h-[30rem] overflow-hidden"><Sea compact /><div className="wrap pointer-events-none relative pt-32 md:pt-[16vh]"><Words as="h1" text="We sell the good part of the year" className="h1 max-w-4xl" delay={0.1} /></div></section>
      <section className="wrap grid gap-8 pt-24 md:grid-cols-12"><Words text="It started with one broken parasol" className="h2 md:col-span-7" /><Reveal delay={0.1} className="grid gap-4 text-lg text-muted md:col-span-5"><p>Everyone has bought a beach umbrella that lasted a single afternoon. SunCart is a shop for people who are done with that.</p><p>We look for things that can take salt, sand and sun, then keep the list short enough to choose from.</p></Reveal></section>
      <dl className="wrap mt-20 grid grid-cols-2 gap-8 border-y border-line py-12 lg:grid-cols-4">{[[products.length, "products"], [categories.length, "categories"], [60, "days to return"], [stores.length, "stores by the sea"]].map(([n, label]) => <div key={label} className="flex flex-col-reverse"><dt className="text-muted">{label}</dt><dd className="display text-6xl md:text-7xl"><Count to={n} /></dd></div>)}</dl>
      <section className="wrap grid items-center gap-10 pt-24 md:grid-cols-2 md:gap-16"><div className="relative aspect-[4/5] overflow-hidden rounded-[28px]"><Image src={looks[3].photo} alt="A striped sun hat and towel beside a pool" fill sizes="(max-width: 768px) 95vw, 50vw" className="slide-photo object-cover" /></div><ul className="grid gap-10">{values.map(([t, d], i) => <Reveal as="li" key={t} delay={i * 0.1}><h3 className="display text-3xl md:text-4xl">{t}</h3><p className="mt-3 max-w-md text-lg text-muted">{d}</p></Reveal>)}</ul></section>
      <section className="wrap pt-20"><Words text="Come and try things on" className="h2 mb-8" /><div className="grid gap-5 md:grid-cols-3">{stores.map((s, i) => <Reveal key={s.city} delay={i * 0.1}><div className="group relative aspect-[3/4] overflow-hidden rounded-[28px] text-white"><Image src={s.photo} alt="" fill sizes="(max-width: 768px) 95vw, 33vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" /><div className="absolute inset-x-0 bottom-0 shade p-6 pt-24"><h3 className="text-3xl">{s.city}</h3><p>{s.address}</p><p>{s.hours}</p></div></div></Reveal>)}</div><p className="mt-4 text-sm text-muted">Sample locations for this demo.</p><div className="mt-8"><Link className="btn btn-sun" href="/products">See what we stock</Link></div></section>
    </>
  );
}
