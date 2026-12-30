"use client";
import Image from "next/image";
import AutoplayButton from "@/components/ui/Autoplay";
import Link from "@/components/ui/Link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { PiCaretLeft, PiCaretRight } from "react-icons/pi";
import { pick } from "@/data/products";
import { Price } from "@/components/ui/Bits";
import { useAutoplay } from "@/lib/motion";
import { Reveal, Words } from "@/components/ui/Motion";

const items = pick("sorbet-ovals", "ochre-espadrille", "honey-weave-shopper", "peach-glow-oil", "reef-red-camp-shirt", "coral-stripe-deckchair", "clementine-bucket", "aqua-strap-flip-flop", "pressed-flower-oil", "round-rattan-bag", "flamingo-pool-float");
const step = 360 / items.length;

/** A ring of products in CSS 3D. It turns slowly until someone takes over. */
export default function Carousel3D() {
  const ring = useRef(null);
  const drag = useRef(null);
  const [turn, setTurn] = useState(0);
  const box = useRef(null);
  const [playing, setPlaying] = useAutoplay(box, () => setTurn((t) => t + 1), 2600);
  const router = useRouter();
  const front = ((turn % items.length) + items.length) % items.length;
  const p = items[front];

  const move = (e) => {
    if (!drag.current) return;
    drag.current.dx = e.clientX - drag.current.x;
    ring.current.style.transition = "none";
    ring.current.style.setProperty("--drag", `${drag.current.dx * 0.16}deg`);
  };
  const release = (e) => {
    const d = drag.current;
    if (!d) return;
    drag.current = null;
    ring.current.style.transition = "";
    ring.current.style.setProperty("--drag", "0deg");
    if (Math.abs(d.dx) > 8) return setTurn((t) => t - (Math.round((d.dx * 0.16) / step) || Math.sign(d.dx) * (Math.abs(d.dx) > 40 ? 1 : 0)));
    const hit = e.type === "pointerup" && document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-i]");
    if (!hit) return;
    const i = +hit.dataset.i;
    if (i === front) return router.push(`/products/${p.slug}`);
    let by = i - front;
    if (by > items.length / 2) by -= items.length;
    if (by < -items.length / 2) by += items.length;
    setTurn((t) => t + by);
  };

  return (
    <section ref={box} className="overflow-hidden pt-20">
      <div className="wrap text-center">
        <Words text="Give it a spin" className="h2" />
        <Reveal className="mt-3 text-lg text-muted">Drag the ring. Tap the one in front to see it properly.</Reveal>
      </div>
      <div className="ring-stage" onPointerDown={(e) => { setPlaying(false); drag.current = { x: e.clientX, dx: 0 }; e.currentTarget.setPointerCapture(e.pointerId); }} onPointerMove={move} onPointerUp={release} onPointerCancel={release} aria-hidden>
        <div ref={ring} className="ring-spin" style={{ "--turn": `${-turn * step}deg` }}>
          {items.map((x, i) => (
            <div key={x.id} data-i={i} className="ring-card" style={{ "--at": `${i * step}deg`, opacity: Math.min(Math.abs(i - front), items.length - Math.abs(i - front)) > 3 ? 0 : 1 }}>
              <Image src={x.photo} alt="" fill sizes="264px" draggable={false} className="object-cover" />
            </div>
          ))}
        </div>
      </div>
      <div className="wrap flex items-center justify-center gap-4 sm:gap-8">
        <button className="icon-btn bg-raise" onClick={() => { setPlaying(false); setTurn((t) => t - 1); }} aria-label="Previous product"><PiCaretLeft /></button>
        <div key={p.id} className="enter grid h-16 w-60 content-center justify-items-center text-center">
          <Link className="h3 display hover:underline" href={`/products/${p.slug}`}>{p.name}</Link><Price product={p} />
        </div>
        <button className="icon-btn bg-raise" onClick={() => { setPlaying(false); setTurn((t) => t + 1); }} aria-label="Next product"><PiCaretRight /></button>
        <AutoplayButton playing={playing} onChange={setPlaying} />
      </div>
    </section>
  );
}
