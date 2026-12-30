"use client";
import Image from "next/image";
import AutoplayButton from "@/components/ui/Autoplay";
import Link from "@/components/ui/Link";
import { useRef, useState } from "react";
import { useAutoplay } from "@/lib/motion";
import { pick } from "@/data/products";
import { Price } from "@/components/ui/Bits";
import Waves from "@/components/ui/Waves";

const hours = [
  { time: "7 am", title: "First swim, empty beach", text: "Cool sand, flat water, one towel.", sky: "#cdeef3", sun: "#ffe08a", sea: "#5fb9c6", at: [36, 62], items: pick("deep-cove-one-piece", "regatta-stripe-towel", "aqua-strap-flip-flop") },
  { time: "Noon", title: "Shade is everything", text: "Big brim, dark lenses, a parasol that stays put.", sky: "#8edcf0", sun: "#ffc52e", sea: "#1696b4", at: [42, 12], items: pick("daisy-band-sun-hat", "sunflower-scallop-parasol", "shoreline-wayfarer") },
  { time: "6 pm", title: "Golden hour, slow walk", text: "Something linen, something amber.", sky: "#ffb45e", sun: "#ff6a2b", sea: "#b0483a", at: [35, 64], items: pick("cloud-linen-blouse", "golden-hour-navigator", "woven-leather-slide") },
  { time: "10 pm", title: "Salt hair, late dinner", text: "Navy linen and skin that remembers the day.", sky: "#082534", sun: "#fff3d0", sea: "#04141d", at: [80, 8], items: pick("night-birds-shirt", "after-sun-milk", "sand-linen-throw") },
];

export default function DayStory() {
  const [at, setAt] = useState(1);
  const box = useRef(null);
  const [playing, setPlaying] = useAutoplay(box, () => setAt((i) => (i + 1) % hours.length), 5000);
  const hour = hours[at];
  return (
    <section ref={box} className="relative overflow-hidden pb-32 pt-14 transition-colors duration-500" style={{ background: hour.sky, color: at === 3 ? "#fff" : "#062a38" }} aria-label="A day in the sun">
      <div className="absolute inset-0 transition-transform duration-1000 ease-out" style={{ transform: `translate(${hour.at[0]}%, ${hour.at[1]}%)` }} aria-hidden>
        <div className="h-28 w-28 rounded-full transition-colors duration-500 md:h-44 md:w-44" style={{ background: hour.sun }} />
      </div>
      <div className="absolute inset-x-0 bottom-0 h-12 transition-colors duration-500" style={{ background: hour.sea }} aria-hidden><Waves color={hour.sea} height={56} className="!absolute inset-x-0 bottom-[98%]" /></div>
      <div className="wrap relative">
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Time of day">
          {hours.map((h, i) => <button key={h.time} aria-pressed={at === i} onClick={() => { setAt(i); setPlaying(false); }} className="min-h-11 rounded-full border-2 border-current/30 px-5 font-semibold transition-colors aria-pressed:border-current">{h.time}</button>)}
          <AutoplayButton playing={playing} onChange={setPlaying} />
        </div>
        <div key={at} className="enter grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <p className="display text-[clamp(3.4rem,9vw,7rem)] !leading-[0.9]">{hour.time}</p>
            <h2 className="h3 mt-4 !text-2xl">{hour.title}</h2>
            <p className="mt-2 text-lg">{hour.text}</p>
          </div>
          <ul className="grid grid-cols-3 gap-3 md:gap-5">
            {hour.items.map((p, i) => (
              <li key={p.id} className="enter" style={{ animationDelay: `${i * 90}ms`, animationFillMode: "backwards" }}>
                <Link href={`/products/${p.slug}`} className="block rounded-[22px] bg-surface p-2 text-ink transition-transform duration-300 hover:-translate-y-1.5">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-[16px]"><Image src={p.photo} alt="" fill sizes="(max-width: 768px) 30vw, 210px" className="object-cover" /></span>
                  <span className="block truncate px-1.5 pt-2 text-sm font-semibold">{p.name}</span><Price product={p} className="px-1.5 pb-1 text-sm" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
