"use client";
import { useRef } from "react";

/** A cut-out from the 3D beach that floats on the water. Some bounce when tapped. */
export default function Prop({ name, className = "", bounce = false }) {
  const ref = useRef(null);
  const hop = () => {
    ref.current.animate(
      [{ transform: "none" }, { transform: "translateY(-120%) rotate(200deg)", easing: "cubic-bezier(.5,0,.9,.5)" }, { transform: "translateY(0) rotate(360deg)" }],
      { duration: 900, easing: "cubic-bezier(.1,.6,.4,1)" },
    );
  };
  return (
    <div className={`prop ${className}`} onPointerDown={bounce ? hop : undefined} aria-hidden>
      <div ref={ref}><div className={`prop-img float img-${name}`} /></div>
    </div>
  );
}
