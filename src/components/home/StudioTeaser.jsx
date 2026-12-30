"use client";
import Image from "next/image";
import AutoplayButton from "@/components/ui/Autoplay";
import Link from "@/components/ui/Link";
import { useRef, useState } from "react";
import { useAutoplay } from "@/lib/motion";
import { Reveal, Words } from "@/components/ui/Motion";

const options = [
  { name: "Sunset", frame: "#5c2f16", lens: "#ff5a2a", bg: "#ffc52e", ink: "#062a38" },
  { name: "Lagoon", frame: "#ffffff", lens: "#0a94a8", bg: "#8fe0e3", ink: "#062a38" },
  { name: "Midnight", frame: "#10181c", lens: "#23323a", bg: "#0b6f89", ink: "#ffffff" },
  { name: "Hibiscus", frame: "#d92e4a", lens: "#5c1230", bg: "#ffb7c2", ink: "#062a38" },
];

export default function StudioTeaser() {
  const [at, setAt] = useState(0);
  const box = useRef(null);
  const [playing, setPlaying] = useAutoplay(box, () => setAt((i) => (i + 1) % options.length), 3500);
  const o = options[at];
  return (
    <section ref={box} className="mt-20 overflow-hidden transition-colors duration-500" style={{ backgroundColor: o.bg, color: o.ink }}>
      <div className="wrap grid items-center gap-8 py-14 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <Words text="Build a pair nobody else has" className="h2" />
          <Reveal>
            <p className="mt-4 max-w-sm text-lg">Four shapes, every frame colour, and lenses you can see through. Spin it round in 3D before you buy.</p>
            <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Example pairs">
              {options.map((x, i) => (
                <button key={x.name} aria-pressed={at === i} onClick={() => { setAt(i); setPlaying(false); }} className="flex min-h-11 items-center gap-2 rounded-full border-2 border-current/25 py-1.5 pl-2 pr-4 font-semibold transition-colors aria-pressed:border-current">
                  <span className="flex"><span className="h-6 w-6 rounded-full border border-black/10" style={{ background: x.frame }} /><span className="-ml-2 h-6 w-6 rounded-full border border-black/10" style={{ background: x.lens }} /></span>{x.name}
                </button>
              ))}
              <AutoplayButton playing={playing} onChange={setPlaying} />
            </div>
            <Link href="/studio" className="btn mt-7" style={{ background: o.ink, color: o.bg }}>Open the studio</Link>
          </Reveal>
        </div>
        <div className="sway mx-auto w-full max-w-[34rem]"><Image key={o.name} src={`/scenes/shades-${o.name.toLowerCase()}.webp`} alt={`${o.name} sunglasses`} width={505} height={241} unoptimized className="enter w-full" /></div>
      </div>
    </section>
  );
}
