"use client";
import { useEffect, useEffectEvent, useState } from "react";

/** True when the visitor asked their system for less motion. */
export const calmMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * Runs a step on a timer while the section is on screen. It waits while the
 * visitor is pointing at it and stops for good once they take over.
 */
export function useAutoplay(ref, step, ms) {
  const [playing, setPlaying] = useState(true);
  const run = useEffectEvent(step);
  useEffect(() => {
    if (!playing || calmMotion()) return;
    const el = ref.current;
    let visible = false;
    let busy = false;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0.35 });
    const enter = () => { busy = true; };
    const leave = () => { busy = false; };
    io.observe(el);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("focusin", enter);
    el.addEventListener("focusout", leave);
    const id = setInterval(() => { if (visible && !busy && !document.hidden) run(); }, ms);
    return () => {
      clearInterval(id);
      io.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("focusin", enter);
      el.removeEventListener("focusout", leave);
    };
  }, [ref, playing, ms]);
  return [playing, setPlaying];
}
