"use client";
import dynamic from "next/dynamic";
import { useRef, useState } from "react";
import { PiArrowsClockwise, PiHandbag, PiPause, PiPlay, PiShuffle } from "react-icons/pi";
import { pick } from "@/data/products";
import { addCustom, useMoney } from "@/lib/shop";
import { Words } from "@/components/ui/Motion";
import Rail from "@/components/shop/Rail";

const StudioScene = dynamic(() => import("@/components/three/StudioScene"), { ssr: false });

const shapes = [["square", "Square", "M4 8h30q3 0 3 4v10q0 6-6 6H8q-5 0-5-6V11q0-3 1-3"], ["round", "Round", "M20 4a14 14 0 1 0 .1 0"], ["aviator", "Aviator", "M4 6h30q4 14-8 24Q18 36 9 27 1 18 4 6"], ["cat", "Cat-eye", "M3 11 38 3q2 22-14 25Q4 31 3 11"]];
const frames = [["Ink", "#14181a"], ["Tortoise", "#6b3a1c"], ["Pearl", "#f2f0ea"], ["Gold", "#d8a02c"], ["Coral", "#ff5a36"], ["Lagoon", "#0f9bb0"], ["Lemon", "#ffcf3a"], ["Hibiscus", "#d92e4a"]];
const lenses = [["Smoke", "#22282c"], ["Amber", "#c8691a"], ["Forest", "#1e5a43"], ["Sunset", "#ff5a2a"], ["Ocean", "#1277c9"], ["Rose", "#e0567f"], ["Violet", "#6d4cc2"], ["Champagne", "#d9b98a"]];
const finishes = [["gloss", "Gloss", 0], ["matte", "Matte", 0], ["metal", "Metal", 15]];
const BASE = 89;
const MIRROR = 12;

function Swatches({ label, options, value, onChange }) {
  return (
    <fieldset><legend className="mb-2.5 font-semibold">{label}: <span className="font-normal text-muted">{options.find(([, h]) => h === value)[0]}</span></legend>
      <div className="flex flex-wrap gap-1.5">{options.map(([name, hex]) => <button key={hex} type="button" aria-label={name} title={name} aria-pressed={value === hex} onClick={() => onChange(hex)} className="grid h-11 w-11 place-items-center rounded-full border-2 border-transparent transition aria-pressed:border-ink"><span className="h-8 w-8 rounded-full border border-black/15 transition-transform hover:scale-110" style={{ background: hex }} /></button>)}</div>
    </fieldset>
  );
}

export default function Studio() {
  const [design, setDesign] = useState({ shape: "square", frame: "#6b3a1c", lens: "#1e5a43", finish: "gloss", mirror: false });
  const [spinning, setSpinning] = useState(true);
  const [initials, setInitials] = useState("");
  const shot = useRef(null);
  const money = useMoney();
  const patch = (p) => setDesign((d) => ({ ...d, ...p }));
  const price = BASE + finishes.find(([id]) => id === design.finish)[2] + (design.mirror ? MIRROR : 0);
  const nameOf = (list, hex) => list.find(([, h]) => h === hex)[0];
  const any = (list) => list[Math.floor(Math.random() * list.length)];

  const add = () => {
    const shape = shapes.find(([id]) => id === design.shape)[1];
    addCustom({
      name: `Your ${shape.toLowerCase()} pair`,
      price,
      image: shot.current?.() ?? pick("shoreline-wayfarer")[0].photo,
      detail: `${nameOf(frames, design.frame)} ${design.finish} frame, ${nameOf(lenses, design.lens).toLowerCase()}${design.mirror ? " mirror" : ""} lens${initials ? `, "${initials}"` : ""}`,
    });
  };

  return (
    <>
      <section className="grid min-h-dvh bg-raise pt-24 lg:grid-cols-[1fr_27rem]">
        <div className="relative flex min-h-[30rem] flex-col lg:sticky lg:top-24 lg:h-[calc(100dvh-6rem)] lg:self-start">
          <div className="px-5 pt-6 md:pl-[max(1.25rem,calc((100vw-78rem)/2))]"><Words as="h1" text="Shade studio" className="h1" /><p className="mt-3 text-lg text-muted">Drag to turn your pair around.</p></div>
          <StudioScene design={design} spinning={spinning} shotRef={shot} className="min-h-80 flex-1 cursor-grab active:cursor-grabbing" />
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            <button className="btn btn-sm bg-surface" onClick={() => setSpinning((s) => !s)}>{spinning ? <PiPause /> : <PiPlay />}{spinning ? "Hold still" : "Spin"}</button>
            <button className="btn btn-sm bg-surface" onClick={() => setDesign({ shape: any(shapes)[0], frame: any(frames)[1], lens: any(lenses)[1], finish: any(finishes)[0], mirror: Math.random() > 0.5 })}><PiShuffle /> Surprise me</button>
          </div>
        </div>
        <form className="m-3 grid content-start gap-6 rounded-[28px] bg-surface p-6 md:p-8" onSubmit={(e) => { e.preventDefault(); add(); }}>
          <fieldset><legend className="mb-2.5 font-semibold">Shape</legend><div className="grid grid-cols-4 gap-2">{shapes.map(([id, name, d]) => <button type="button" key={id} aria-pressed={design.shape === id} onClick={() => patch({ shape: id })} className="grid justify-items-center gap-1.5 rounded-2xl border-2 border-line px-1 py-3 text-sm transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-raise"><svg viewBox="0 0 40 36" className="h-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" aria-hidden><path d={`${d}z`} /></svg>{name}</button>)}</div></fieldset>
          <Swatches label="Frame" options={frames} value={design.frame} onChange={(frame) => patch({ frame })} />
          <Swatches label="Lens" options={lenses} value={design.lens} onChange={(lens) => patch({ lens })} />
          <fieldset><legend className="mb-2.5 font-semibold">Finish</legend><div className="flex flex-wrap gap-2">{finishes.map(([id, name, extra]) => <button type="button" key={id} className="chip" aria-pressed={design.finish === id} onClick={() => patch({ finish: id })}>{name}{extra > 0 && ` +${money(extra)}`}</button>)}</div></fieldset>
          <label className="flex items-center gap-3 font-semibold"><input type="checkbox" className="h-5 w-5 accent-[var(--sea)]" checked={design.mirror} onChange={(e) => patch({ mirror: e.target.checked })} />Mirror coating <span className="font-normal text-muted">+{money(MIRROR)}</span></label>
          <label className="grid gap-2 font-semibold">Initials inside the arm, free<input className="field font-normal uppercase" maxLength={3} value={initials} onChange={(e) => setInitials(e.target.value.toUpperCase().replace(/[^A-Z]/g, ""))} placeholder="Up to 3 letters" /></label>
          <div className="flex items-center justify-between border-t border-line pt-5"><span className="display text-4xl tabular-nums" aria-live="polite">{money(price)}</span><button type="button" className="icon-btn bg-raise" aria-label="Start again" onClick={() => { setDesign({ shape: "square", frame: "#6b3a1c", lens: "#1e5a43", finish: "gloss", mirror: false }); setInitials(""); }}><PiArrowsClockwise /></button></div>
          <button className="btn btn-sun"><PiHandbag /> Add this pair to bag</button>
        </form>
      </section>
      <Rail className="pt-24" title="Or pick one we made earlier" products={pick("olive-grove-rounds", "lagoon-cat-eye", "seventies-shield", "golden-hour-navigator", "seaglass-mirror", "red-tide-navigator", "oyster-rounds", "pier-tortoise-rounds")} />
    </>
  );
}
