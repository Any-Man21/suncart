"use client";
import { Component, useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

class Guard extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** Reports once when frames keep arriving late. */
function Watchdog({ onSlow }) {
  const late = useRef(0);
  useFrame((_, dt) => {
    if (dt > 0.25) return;
    late.current = Math.max(0, late.current + (dt > 0.026 ? 1 : -1));
    if (late.current === 45) {
      late.current = 0;
      onSlow();
    }
  });
  return null;
}

/** A canvas that draws only while on screen, and steps its quality down if it struggles. */
export default function Stage({ children, className = "", label, live = true, dpr = 1.25, onGiveUp, ...canvas }) {
  const box = useRef(null);
  const [visible, setVisible] = useState(false);
  const [level, setLevel] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.05 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);

  const slow = () => {
    if (level === 0) setLevel(1);
    else onGiveUp?.();
  };
  return (
    <div ref={box} className={className} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <Guard>
        <Canvas dpr={level ? 0.75 : dpr < 1 ? dpr : [1, dpr]} frameloop={!visible ? "never" : live ? "always" : "demand"} gl={{ antialias: dpr >= 1, alpha: true }} {...canvas}>
          {live && <Watchdog onSlow={slow} />}
          {children}
        </Canvas>
      </Guard>
    </div>
  );
}
