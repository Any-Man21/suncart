"use client";
import { photoUrl } from "./photo";

/**
 * Accepts an Unsplash photo id ("1623...-edd..."), optionally with a crop
 * suffix ("id#zoom=2&x=.5&y=.4"), or any ordinary URL.
 */
export default function imageLoader({ src, width, quality }) {
  if (/^(data:|https?:|\/)/.test(src)) return src;
  return photoUrl(src, { width, quality });
}
