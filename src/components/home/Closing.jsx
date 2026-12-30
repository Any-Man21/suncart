"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { PiArrowCounterClockwise, PiGift, PiStorefront, PiTruck } from "react-icons/pi";
import { journal, sampleReviews } from "@/data/content";
import { Stars } from "@/components/ui/Bits";
import { Reveal, Words } from "@/components/ui/Motion";

export function Reviews() {
  return (
    <section className="overflow-hidden pt-20">
      <div className="wrap mb-10"><Words text="Heard on the sand" className="h2" /><p className="mt-3 text-muted">Sample reviews, written for this demo.</p></div>
      <div className="marquee-box">
        <div className="marquee flex w-max" style={{ "--speed": "60s" }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex" aria-hidden={copy === 1}>
              {sampleReviews.map((r, i) => (
                <li key={r.name} className={`mr-5 flex w-80 flex-col rounded-[24px] p-6 md:w-96 ${["bg-surface", "bg-sun text-on-sun", "bg-raise", "bg-[#07536a] text-white"][i % 4]}`}>
                  <p className="display text-xl">{r.title}</p><p className="mt-3 flex-1">{r.text}</p>
                  <p className="mt-5 flex items-center justify-between font-semibold">{r.name}<Stars value={r.stars} className="[&_*]:!text-current" /></p>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

export function JournalTeaser() {
  const [lead, ...rest] = journal;
  return (
    <section className="wrap pt-20">
      <div className="mb-8 flex items-end justify-between gap-5"><Words text="Good things to know before noon" className="h2" /><Link href="/journal" className="link shrink-0 font-semibold">Read the journal</Link></div>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-10">
        <Reveal>
          <Link href={`/journal/${lead.slug}`} className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-[28px] text-white">
            <Image src={lead.photo} alt="" fill sizes="(max-width: 1024px) 95vw, 50vw" className="object-cover transition-transform duration-1000 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 shade p-7 pt-28"><span className="h3 display block !text-3xl">{lead.title}</span><span className="mt-2 block">{lead.intro}</span></span>
          </Link>
        </Reveal>
        <ul className="grid content-between gap-5">
          {rest.map((a, i) => (
            <Reveal as="li" key={a.slug} delay={i * 0.1}>
              <Link href={`/journal/${a.slug}`} className="group flex items-center gap-5"><span className="relative block h-32 w-36 shrink-0 overflow-hidden rounded-[20px] sm:w-48"><Image src={a.photo} alt="" fill sizes="192px" className="object-cover transition-transform duration-700 group-hover:scale-110" /></span><span><span className="h3 display block group-hover:underline">{a.title}</span><span className="mt-1.5 block text-muted">{a.minutes} minute read</span></span></Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

const facts = [
  [PiTruck, "Free from $100", "Standard delivery in 3 to 5 days.", "/help/delivery"],
  [PiArrowCounterClockwise, "60 days to decide", "Send anything unused back.", "/help/returns"],
  [PiStorefront, "Ready in 2 hours", "Collect from a store near you.", "/contact"],
  [PiGift, "Wrapped by hand", "Add a note at the bag. $6.", "/cart"],
];

export function Service() {
  return (
    <section className="wrap pt-20">
      <ul className="grid gap-x-8 gap-y-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4">
        {facts.map(([Icon, title, text, href], i) => (
          <Reveal as="li" key={title} delay={i * 0.08}><Link href={href} className="group block"><Icon className="text-4xl text-sea transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:-rotate-6" /><h3 className="h3 mt-3 group-hover:underline">{title}</h3><p className="mt-1 text-muted">{text}</p></Link></Reveal>
        ))}
      </ul>
    </section>
  );
}
