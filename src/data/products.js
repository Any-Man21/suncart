import catalogue from "./catalogue.json";

export const categories = [
  { id: "sunglasses", name: "Sunglasses", line: "SunShade", photo: "1589642380614-4a8c2147b857", blurb: "Frames for glare, sand and very long lunches." },
  { id: "hats", name: "Hats", line: "BeachMode", blurb: "Straw, canvas and enough brim to share." },
  { id: "suncare", name: "Sun care", line: "SunCare", blurb: "Creams, oils and balms for before and after." },
  { id: "swimwear", name: "Swimwear", line: "WaveRider", blurb: "Suits and shorts that are happy to stay wet." },
  { id: "clothing", name: "Clothing", line: "IslandStyle", blurb: "Linen, camp shirts and easy dresses." },
  { id: "footwear", name: "Footwear", line: "FootFlex", blurb: "Flip-flops to sneakers, all fine with sand." },
  { id: "bags", name: "Bags", line: "ShoreCarry", blurb: "Baskets, totes and packs for the long way round." },
  { id: "beach", name: "Beach living", line: "DryQuick", blurb: "Towels, parasols and chairs to claim your spot." },
];

const details = {
  sunglasses: { materials: "Acetate or steel frame, tinted lens", care: "Rinse with fresh water after the beach. Dry with a soft cloth.", fit: "One size. Medium bridge.", sizes: null },
  hats: { materials: "Straw, raffia or cotton, see photo", care: "Spot clean only. Store on its crown, never on the brim.", fit: "True to size. Inner band adjusts by 2 cm.", sizes: ["S/M", "L/XL"] },
  suncare: { materials: "Recyclable bottle, tube or jar", care: "Keep out of direct sun. Use within 12 months of opening.", fit: "Patch test first if your skin is sensitive.", sizes: null },
  swimwear: { materials: "Stretch swim fabric, fully lined", care: "Rinse in cold water. Dry flat in the shade.", fit: "Close fit. Between sizes, take the larger one.", sizes: ["XS", "S", "M", "L", "XL"] },
  clothing: { materials: "Linen or cotton", care: "Wash at 30 degrees. Hang to dry.", fit: "Relaxed fit. Take your usual size.", sizes: ["XS", "S", "M", "L", "XL"] },
  footwear: { materials: "Rubber, canvas, suede or leather, see photo", care: "Brush off sand. Keep leather away from salt water.", fit: "Half sizes should round up.", sizes: ["36", "37", "38", "39", "40", "41", "42", "43", "44"] },
  bags: { materials: "Canvas, straw or leather, see photo", care: "Wipe with a damp cloth. Stuff with paper to hold its shape.", fit: "See the photo for scale.", sizes: null },
  beach: { materials: "Cotton, hardwood or coated canvas", care: "Shake out sand and dry fully before storing.", fit: "Packs down for the car.", sizes: null },
};

export const colors = {
  black: "#1c1c1e", white: "#ffffff", grey: "#9aa3a8", natural: "#d9c29a", brown: "#8a5633",
  gold: "#d8a02c", yellow: "#ffd02e", orange: "#ff8a2b", red: "#dc2f2f", pink: "#ff8fab",
  purple: "#9a7bd0", blue: "#2f7fd6", green: "#2f9468",
};

const categoryById = Object.fromEntries(categories.map((c) => [c.id, c]));

export const products = catalogue.map((p) => ({
  ...p,
  brand: categoryById[p.category].line,
  categoryName: categoryById[p.category].name,
  sizes: details[p.category].sizes,
  isNew: p.added < 28,
  sale: p.was ? Math.round((1 - p.price / p.was) * 100) : 0,
  // One genuine photograph per product, shown whole and in two close crops.
  gallery: [p.photo, `${p.photo}#zoom=1.9&x=0.5&y=0.55`, `${p.photo}#zoom=2.8&x=0.55&y=0.6`],
}));

for (const c of categories) c.photo = products.find((p) => p.category === c.id).photo;
for (const c of categories) c.count = products.filter((p) => p.category === c.id).length;

const byId = new Map(products.map((p) => [p.id, p]));
const bySlug = new Map(products.map((p) => [p.slug, p]));

export const getProduct = (id) => byId.get(Number(id));
export const getBySlug = (slug) => bySlug.get(slug) ?? byId.get(Number(slug));
export const getCategory = (id) => categoryById[id];
export const getDetails = (product) => details[product.category];
export const pick = (...slugs) => slugs.map((s) => bySlug.get(s)).filter(Boolean);

// Hand-picked to open the shop. The rest follow by popularity.
const lead = pick("reef-red-camp-shirt", "montecristi-panama", "golden-hour-navigator", "candy-stripe-deckchair", "ochre-espadrille", "seaglass-mirror", "honey-weave-shopper", "peach-glow-oil", "plaza-wrap-dress", "clementine-bucket", "flap-mini-backpack", "regatta-stripe-towel");
const rank = new Map(lead.map((p, i) => [p.id, i - lead.length]));
const popular = (a, b) => (rank.get(a.id) ?? 0) - (rank.get(b.id) ?? 0) || b.reviews * b.rating - a.reviews * a.rating;

export const newest = [...products].sort((a, b) => a.added - b.added);
export const bestsellers = [...products].filter((p) => p.stock).sort(popular);
export const onSale = products.filter((p) => p.sale).sort((a, b) => b.sale - a.sale);

/** Items that pair with a product: one from each other category, close in colour first. */
export function pairsWith(product, count = 3) {
  const out = [];
  const start = categories.findIndex((c) => c.id === product.category);
  for (let i = 1; i < categories.length && out.length < count; i++) {
    const cat = categories[(start + i * 3) % categories.length];
    if (cat.id === product.category) continue;
    const pool = products.filter((p) => p.category === cat.id && p.stock);
    out.push(pool.find((p) => p.color === product.color) ?? pool[product.id % pool.length]);
  }
  return out;
}

export function related(product, count = 8) {
  return products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .sort((a, b) => Math.abs(a.price - product.price) - Math.abs(b.price - product.price))
    .slice(0, count);
}

/** Every word must match somewhere; name matches rank first. */
export function search(query, limit = 8) {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return products
    .map((p) => {
      const name = p.name.toLowerCase();
      const rest = `${p.categoryName} ${p.category} ${p.brand} ${p.color} ${p.blurb}`.toLowerCase();
      let score = 0;
      for (const w of words) {
        if (name.startsWith(w)) score += 4;
        else if (name.includes(w)) score += 3;
        else if (rest.includes(w)) score += 1;
        else return null;
      }
      return { p, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || b.p.reviews - a.p.reviews)
    .slice(0, limit)
    .map((r) => r.p);
}

export const sorters = {
  featured: popular,
  newest: (a, b) => a.added - b.added,
  "price-low": (a, b) => a.price - b.price,
  "price-high": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

/** Applies the shop page filters. Empty arrays and nulls mean "any". */
export function filterProducts({ q = "", category = [], color = [], size = [], max = null, rating = 0, sale = false, stock = false, fresh = false, sort = "featured" }) {
  const base = q ? search(q, Infinity) : [...products];
  const list = base.filter(
    (p) =>
      (!category.length || category.includes(p.category)) &&
      (!color.length || color.includes(p.color)) &&
      (!size.length || p.sizes?.some((s) => size.includes(s))) &&
      (max == null || p.price <= max) &&
      p.rating >= rating &&
      (!sale || p.sale > 0) &&
      (!stock || p.stock > 0) &&
      (!fresh || p.isNew),
  );
  return q && sort === "featured" ? list : list.sort(sorters[sort] ?? sorters.featured);
}
