import { PiPause, PiPlay } from "react-icons/pi";

/** Lets people stop anything that moves by itself. */
export default function AutoplayButton({ playing, onChange, className = "" }) {
  return <button className={`icon-btn ${className}`} aria-label={playing ? "Pause the slideshow" : "Play the slideshow"} onClick={() => onChange(!playing)}>{playing ? <PiPause /> : <PiPlay />}</button>;
}
