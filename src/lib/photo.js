export function photoUrl(src, { width = 800, height, quality = 46 } = {}) {
  const [id, crop] = src.split("#");
  const params = new URLSearchParams({ fm: "webp", fit: "crop", w: width, q: quality });
  if (height) params.set("h", height);
  if (crop) {
    const c = new URLSearchParams(crop);
    params.set("crop", "focalpoint");
    params.set("fp-z", c.get("zoom"));
    params.set("fp-x", c.get("x"));
    params.set("fp-y", c.get("y"));
    params.set("h", Math.round(width * 1.2));
  }
  return `https://images.unsplash.com/photo-${id}?${params}`;
}
