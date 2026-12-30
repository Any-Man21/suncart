"use client";
import { Fragment, useEffect, useRef } from "react";

let observer;
/** One observer for the whole page. Each element animates once, in CSS. */
function watch(el) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add("in");
        observer.unobserve(e.target);
      }
    },
    { rootMargin: "0px 0px -40px" },
  );
  observer.observe(el);
  return () => observer.unobserve(el);
}

export function Reveal({ children, delay = 0, className = "", as: Tag = "div" }) {
  const ref = useRef(null);
  useEffect(() => watch(ref.current), []);
  return <Tag ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${Math.min(delay, 0.24)}s` } : undefined}>{children}</Tag>;
}

/** A heading whose words rise one after another. Page titles do not wait for scripts. */
export function Words({ text, className = "", as = "h2" }) {
  const words = text.split(" ").map((w, i) => <Fragment key={i}>{i > 0 && " "}<span className="word" style={{ "--i": i }}>{w}</span></Fragment>);
  if (as === "h1") return <h1 className={className}>{words}</h1>;
  return <Reveal as={as} className={`words ${className}`}>{words}</Reveal>;
}
