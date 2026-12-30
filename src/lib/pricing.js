export const FREE_SHIPPING_OVER = 100;
export const GIFT_WRAP = 6;
export const TAX_RATE = 0.08;

export const shippingMethods = [
  { id: "standard", name: "Standard", eta: "3 to 5 days", price: 7 },
  { id: "express", name: "Express", eta: "Next working day", price: 16 },
  { id: "pickup", name: "Collect in store", eta: "Ready in 2 hours", price: 0 },
];

export const promos = {
  SUNNY10: { label: "10% off everything", apply: (sub) => sub * 0.1 },
  SPLASH20: { label: "$20 off orders over $150", min: 150, apply: () => 20 },
  FREESHIP: { label: "Free standard delivery", freeShipping: true, apply: () => 0 },
};

export const currencies = {
  USD: { rate: 1, locale: "en-US", digits: 2 },
  EUR: { rate: 0.92, locale: "de-DE", digits: 2 },
  GBP: { rate: 0.79, locale: "en-GB", digits: 2 },
  BDT: { rate: 122, locale: "en-BD", digits: 0 },
};

export function formatMoney(usd, code = "USD") {
  const c = currencies[code] ?? currencies.USD;
  const whole = c.digits === 0 || (code === "USD" && Number.isInteger(usd));
  return new Intl.NumberFormat(c.locale, {
    style: "currency",
    currency: code,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: whole ? 0 : 2,
    maximumFractionDigits: whole ? 0 : 2,
  }).format(usd * c.rate);
}

const cents = (n) => Math.round(n * 100) / 100;

/** Returns an error message, or null when the code can be used. */
export function promoError(code, subtotal) {
  const promo = promos[code];
  if (!promo) return "That code isn't one of ours. Check the spelling.";
  if (promo.min && subtotal < promo.min) return `Spend $${promo.min} or more to use this code.`;
  return null;
}

/** lines: [{ price, qty }] */
export function orderTotals(lines, { promo = null, method = "standard", giftWrap = false } = {}) {
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = cents(lines.reduce((n, l) => n + l.price * l.qty, 0));
  const active = promo && !promoError(promo, subtotal) ? promos[promo] : null;
  const discount = active ? cents(Math.min(subtotal, active.apply(subtotal))) : 0;
  const net = subtotal - discount;
  const base = shippingMethods.find((m) => m.id === method) ?? shippingMethods[0];
  const free = base.id === "standard" && (net >= FREE_SHIPPING_OVER || active?.freeShipping);
  const shipping = count === 0 || free ? 0 : base.price;
  const wrap = giftWrap && count > 0 ? GIFT_WRAP : 0;
  const tax = cents((net + wrap) * TAX_RATE);
  return { count, subtotal, discount, shipping, wrap, tax, total: cents(net + shipping + wrap + tax), toFreeShipping: Math.max(0, cents(FREE_SHIPPING_OVER - net)) };
}
