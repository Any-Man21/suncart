"use client";
import Link from "@/components/ui/Link";
import { looks } from "@/data/content";
import Look from "@/components/shop/Look";
import { Reveal, Words } from "@/components/ui/Motion";

export default function LookSection() {
  const [a, b] = looks;
  return (
    <section className="wrap grid gap-6 pt-20 md:grid-cols-12 md:gap-8">
      <Reveal className="md:col-span-7"><Look look={a} sizes="(max-width: 768px) 95vw, 700px" className="aspect-[4/5] md:aspect-[6/7]" /></Reveal>
      <div className="flex flex-col justify-between gap-8 md:col-span-5">
        <div>
          <Words text="Tap what you like in the picture" className="h2" />
          <Reveal delay={0.1}><p className="mt-4 text-lg text-muted">Every point opens something close to what you see.</p><Link href="/lookbook" className="btn btn-line mt-6">Open the lookbook</Link></Reveal>
        </div>
        <Reveal delay={0.15}><Look look={b} sizes="(max-width: 768px) 95vw, 480px" className="aspect-square" /></Reveal>
      </div>
    </section>
  );
}
