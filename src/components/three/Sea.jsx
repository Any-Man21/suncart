"use client";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useFull3D } from "@/lib/gpu";
import { calmMotion } from "@/lib/motion";
import { startWater } from "@/lib/water";
import Prop from "@/components/ui/Prop";

const Ocean = dynamic(() => import("./Ocean"), { ssr: false });

function Gull({ className }) {
  return (
    <svg viewBox="0 0 40 16" className={`gull ${className}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
      <path className="wing-l" d="M20 11Q13 1 3 5" /><path className="wing-r" d="M20 11Q27 1 37 5" />
    </svg>
  );
}

/**
 * The moving beach. Water is a small shader and everything else is a light
 * layer, so it runs on any machine. Where there is a good graphics card the
 * full Three.js scene takes over.
 */
export default function Sea({ compact = false }) {
  const box = useRef(null);
  const water = useRef(null);
  const capable = useFull3D();
  const [stage, setStage] = useState("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!capable) return;
    const start = () => setStage("full");
    const id = window.requestIdleCallback ? requestIdleCallback(start, { timeout: 2500 }) : setTimeout(start, 1200);
    return () => (window.cancelIdleCallback ? cancelIdleCallback(id) : clearTimeout(id));
  }, [capable]);

  useEffect(() => {
    if (stage === "full" || calmMotion()) return;
    const tall = matchMedia("(max-aspect-ratio: 9/10)").matches;
    return startWater(water.current, { sun: tall ? 0.133 : compact ? 0.245 : 0.204, share: tall ? 0.453 : 0.5, onFirstFrame: () => setReady(true) }) ?? undefined;
  }, [stage, compact]);

  const lean = (e) => {
    if (e.pointerType !== "mouse" || calmMotion()) return;
    box.current.style.setProperty("--lean", (e.clientX / window.innerWidth - 0.5).toFixed(3));
  };

  return (
    <div ref={box} className={`sea ${compact ? "sea-calm" : "sea-hero"}`} onPointerMove={lean} aria-hidden>
      {stage !== "full" && (
        <>
          <div className="sea-sky">
            <div className="stars" />
            <div className="cloud cloud-a" /><div className="cloud cloud-b" /><div className="cloud cloud-c" />
            <div className="sea-sun" /><div className="sea-moon" />
            <Gull className="gull-a" /><Gull className="gull-b" /><Gull className="gull-c" />
            <svg viewBox="0 0 60 60" className="boat"><path d="M31 4v40H8Z" fill="#fff" /><path d="M35 14v30h18Z" fill="#ff5a36" /><path d="M6 48h50l-7 9H13Z" fill="#0b6f89" /></svg>
          </div>
          <div className="sea-water"><canvas ref={water} className={ready ? "opacity-100" : "opacity-0"} /></div>
          {!compact && <Prop name="island" className="on-sea p-island" />}
          <Prop name="ball" className="on-sea p-ball" bounce />
          <Prop name="ring" className="on-sea p-ring" />
        </>
      )}
      {stage === "full" && <Ocean compact={compact} className="page-in absolute inset-0" onGiveUp={() => setStage("gone")} />}
    </div>
  );
}
