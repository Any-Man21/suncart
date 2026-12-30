"use client";
import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { calmMotion } from "./motion";

const listeners = new Set();
const read = () => document.documentElement.dataset.theme ?? "light";

export const useTheme = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    read,
    () => "light",
  );

/** Swaps day and night, opening the new one as a circle from the button. */
export function toggleTheme(event) {
  const next = read() === "dark" ? "light" : "dark";
  const apply = () => {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("suncart.theme", next);
    } catch {}
    flushSync(() => listeners.forEach((l) => l()));
  };
  if (!document.startViewTransition || calmMotion()) return apply();

  const box = event.currentTarget.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document
    .startViewTransition(apply)
    .ready.then(() =>
      document.documentElement.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 480, easing: "cubic-bezier(.65,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
      ),
    )
    .catch(() => {});
}
