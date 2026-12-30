/** Sends a copy of the product photo from where it is to the bag icon. */
export function flyToBag(from) {
  const image = from?.closest("[data-product]")?.querySelector("img");
  const bag = document.querySelector("[data-bag]");
  if (!image || !bag || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const a = image.getBoundingClientRect();
  const b = bag.getBoundingClientRect();
  const size = Math.min(a.width, a.height, 220);
  const ghost = image.cloneNode();
  ghost.removeAttribute("id");
  Object.assign(ghost.style, {
    position: "fixed", inset: "auto", left: `${a.left + (a.width - size) / 2}px`, top: `${a.top + (a.height - size) / 2}px`,
    width: `${size}px`, height: `${size}px`, objectFit: "cover", borderRadius: "28px", zIndex: 200, pointerEvents: "none", margin: 0,
  });
  (image.closest("dialog") ?? document.body).append(ghost);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2);
  const dy = b.top + b.height / 2 - (a.top + a.height / 2);
  ghost
    .animate(
      [
        { transform: "none", borderRadius: "28px" },
        { transform: `translate(${dx * 0.45}px, ${dy * 0.75 - 60}px) scale(.55) rotate(-14deg)`, borderRadius: "50%", offset: 0.55 },
        { transform: `translate(${dx}px, ${dy}px) scale(.06) rotate(20deg)`, borderRadius: "50%", opacity: 0.6 },
      ],
      { duration: 850, easing: "cubic-bezier(.5,0,.3,1)" },
    )
    .finished.finally(() => ghost.remove());
}
