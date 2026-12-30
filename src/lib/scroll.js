"use client";
import { useEffect, useEffectEvent } from "react";

const listeners = new Set();
let last = 0;
let queued = false;

function flush() {
  queued = false;
  const y = window.scrollY;
  listeners.forEach((fn) => fn(y, last));
  last = y;
}
function onScroll() {
  if (queued) return;
  queued = true;
  requestAnimationFrame(flush);
}

/** Calls back at most once a frame. Everyone shares a single scroll listener. */
export function useScroll(callback) {
  const run = useEffectEvent(callback);
  useEffect(() => {
    const fn = (y, before) => run(y, before);
    if (!listeners.size) window.addEventListener("scroll", onScroll, { passive: true });
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
      if (!listeners.size) window.removeEventListener("scroll", onScroll);
    };
  }, []);
}
