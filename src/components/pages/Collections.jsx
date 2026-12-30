"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { categories, colors, newest, products } from "@/data/products";
import Carousel3D from "@/components/home/Carousel3D";
import Rail from "@/components/shop/Rail";
import PageHead from "@/components/ui/PageHead";
import { Reveal, Words } from "@/components/ui/Motion";

const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-8", "md:col-span-6", "md:col-span-6", "md:col-span-8", "md:col-span-4"];

export default function Collections() {
  return (
    <>
      <PageHead title="Eight ways into the water" text="Browse by what you need, or by the colour you're in the mood for." />
      <section className="wrap grid gap-4 pt-8 md:grid-cols-12 md:gap-6">
        {categories.map((c, i) => (
          <Reveal key={c.id} className={spans[i]} delay={(i % 2) * 0.1}>
            <Link href={`/products?category=${c.id}`} className="group relative block h-80 overflow-hidden rounded-[28px] text-white md:h-[27rem]"><div className="overflow-hidden absolute inset-0"><Image src={c.photo} alt="" fill sizes="(max-width: 768px) 95vw, 55vw" className="slide-photo object-cover" /></div><span className="shade absolute inset-x-0 bottom-0 h-2/3" /><span className="absolute inset-x-0 bottom-0 p-6 md:p-8"><span className="display stretch block text-3xl md:text-5xl">{c.name}</span><span className="mt-2 block">{c.blurb} {c.count} styles.</span></span></Link>
          </Reveal>
        ))}
      </section>
      <section className="wrap pt-20"><Words text="Shop by colour" className="h2 mb-8" /><ul className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-7">{Object.entries(colors).map(([name, hex], i) => <Reveal as="li" key={name} delay={i * 0.03}><Link href={`/products?color=${name}`} className="group grid justify-items-center gap-2 py-3 font-semibold capitalize"><span className="aspect-square w-full max-w-28 rounded-full border border-black/10 transition-[border-radius,rotate] duration-500 group-hover:rotate-45 group-hover:rounded-[28%]" style={{ background: hex }} />{name}<span className="-mt-2 text-sm font-normal text-muted">{products.filter((p) => p.color === name).length}</span></Link></Reveal>)}</ul></section>
      <Carousel3D />
      <Rail className="pt-28" title="New in" products={newest.slice(0, 12)} />
    </>
  );
}
