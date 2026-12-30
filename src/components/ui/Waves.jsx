const path = "M0 40 C 120 10 240 10 360 40 S 600 70 720 40 S 960 10 1080 40 S 1320 70 1440 40 V120 H0Z";

/** Two drifting swells. Used where a section meets the sea. */
export default function Waves({ className = "", color = "var(--sea)", height = 90 }) {
  return (
    <div className={`pointer-events-none relative overflow-hidden ${className}`} style={{ height }} aria-hidden>
      {[["24s", 0.4, 6], ["15s", 1, 26]].map(([speed, opacity, top]) => (
        <svg key={speed} className="wave absolute left-0 h-full w-[200%]" style={{ "--speed": speed, top, opacity }} viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={path} fill={color} />
          <path d={path} fill={color} transform="translate(1440 0)" />
        </svg>
      ))}
    </div>
  );
}
