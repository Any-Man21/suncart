"use client";
import { useEffect, useRef } from "react";
import { PiX } from "react-icons/pi";

const sides = {
  right: ["inset-y-0 left-auto right-0 h-dvh w-full max-w-[30rem] sm:rounded-l-[28px]", "translateX(100%)"],
  left: ["inset-y-0 left-0 right-auto h-dvh w-full max-w-[24rem] sm:rounded-r-[28px]", "translateX(-100%)"],
  top: ["inset-x-0 top-0 bottom-auto mx-auto w-full max-w-5xl max-h-dvh overflow-y-auto sm:top-4 sm:w-[calc(100%-2rem)] sm:rounded-[28px]", "translateY(-60px)"],
  center: ["inset-0 m-auto h-fit max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-4xl overflow-y-auto rounded-[28px]", "translateY(50px) scale(.96)"],
};

/** A native modal dialog: focus trap, Escape and backdrop click included. */
export default function Sheet({ open, onClose, side = "right", label, title, className = "", children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);
  const [place, from] = sides[side];
  return (
    <dialog ref={ref} aria-label={label ?? title} className={`sheet ${place} ${className}`} style={{ "--from": from }} onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      <div className={side === "right" || side === "left" ? "flex h-full flex-col" : ""}>
        {title && (
          <div className="flex items-center justify-between px-6 pb-3 pt-5">
            <h2 className="h3">{title}</h2>
            <button className="icon-btn -mr-2" onClick={onClose} aria-label="Close"><PiX /></button>
          </div>
        )}
        {children}
      </div>
    </dialog>
  );
}
