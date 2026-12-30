"use client";
import { useMounted } from "./store";

let answer;
/** True only when the browser has a real graphics card to draw with. */
export function hasGpu() {
  if (answer !== undefined) return answer;
  answer = false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    const name = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "";
    answer = !!gl && !/swiftshader|basic render|llvmpipe|software/i.test(name);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {}
  return answer;
}

/** Whether to run decorative 3D: needs a graphics card, no data saver, no reduced motion. */
export const wantsMotion = () => hasGpu() && !navigator.connection?.saveData && !matchMedia("(prefers-reduced-motion: reduce)").matches;

export const useFull3D = () => useMounted() && wantsMotion();
