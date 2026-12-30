"use client";
import { getProduct } from "@/data/products";
import { formatMoney, orderTotals, promoError } from "./pricing";
import { createStore, useStore } from "./store";

export const cartStore = createStore([], "suncart.cart");
export const savedStore = createStore([], "suncart.saved");
export const wishStore = createStore([], "suncart.wishlist");
export const compareStore = createStore([], "suncart.compare");
export const recentStore = createStore([], "suncart.recent");
export const userStore = createStore(null, "suncart.user");
export const ordersStore = createStore([], "suncart.orders");
export const addressStore = createStore([], "suncart.addresses");
export const reviewStore = createStore({}, "suncart.reviews");
export const alertsStore = createStore([], "suncart.alerts");
export const settingsStore = createStore({ currency: "USD" }, "suncart.settings");
export const checkoutStore = createStore({ promo: null, giftWrap: false, note: "" }, "suncart.checkout");
export const uiStore = createStore({ panel: null, quick: null, chat: false });
export const toastStore = createStore([]);

/* ---------- interface ---------- */

export const openPanel = (panel) => uiStore.set((u) => ({ ...u, panel }));
export const closePanel = () => openPanel(null);
export const openQuick = (id) => uiStore.set((u) => ({ ...u, quick: id }));
export const setChat = (chat) => uiStore.set((u) => ({ ...u, chat }));

let toastId = 0;
export function toast(message, action) {
  const id = ++toastId;
  toastStore.set((t) => [...t.slice(-2), { id, message, action }]);
  setTimeout(() => dismissToast(id), 4200);
}
export const dismissToast = (id) => toastStore.set((t) => t.filter((x) => x.id !== id));

/* ---------- cart ---------- */

const lineKey = (id, size) => (size ? `${id}:${size}` : `${id}`);
const stockOf = (line) => (line.custom ? 10 : (getProduct(line.id)?.stock ?? 0));

export function addToCart(product, { size = null, qty = 1, silent = false } = {}) {
  if (!product.stock) return false;
  const chosen = product.sizes ? (size ?? product.sizes[Math.floor(product.sizes.length / 2)]) : null;
  const key = lineKey(product.id, chosen);
  let capped = false;
  cartStore.set((cart) => {
    const found = cart.find((l) => l.key === key);
    const wanted = (found?.qty ?? 0) + qty;
    capped = wanted > product.stock;
    const next = Math.min(wanted, product.stock);
    return found ? cart.map((l) => (l.key === key ? { ...l, qty: next } : l)) : [...cart, { key, id: product.id, size: chosen, qty: next }];
  });
  if (!silent) {
    toast(capped ? `Only ${product.stock} of ${product.name} left, all in your bag` : `${product.name}${chosen ? ` (${chosen})` : ""} added to your bag`, { label: "View bag", panel: "cart" });
  }
  return true;
}

export function addCustom(custom) {
  cartStore.set((cart) => [...cart, { key: `custom:${Date.now()}`, qty: 1, custom }]);
  toast(`${custom.name} added to your bag`, { label: "View bag", panel: "cart" });
}

export const setQty = (key, qty) =>
  cartStore.set((cart) => (qty < 1 ? cart.filter((l) => l.key !== key) : cart.map((l) => (l.key === key ? { ...l, qty: Math.min(qty, stockOf(l)) } : l))));

export function removeLine(key) {
  const line = cartStore.get().find((l) => l.key === key);
  if (!line) return;
  setQty(key, 0);
  toast("Removed from your bag", { label: "Undo", run: () => cartStore.set((c) => [...c, line]) });
}

export const clearCart = () => cartStore.set([]);

export function saveForLater(key) {
  const line = cartStore.get().find((l) => l.key === key);
  if (!line) return;
  setQty(key, 0);
  savedStore.set((s) => [...s.filter((l) => l.key !== key), line]);
}
export function moveToCart(key) {
  const line = savedStore.get().find((l) => l.key === key);
  if (!line) return;
  savedStore.set((s) => s.filter((l) => l.key !== key));
  cartStore.set((c) => [...c.filter((l) => l.key !== key), line]);
}
export const removeSaved = (key) => savedStore.set((s) => s.filter((l) => l.key !== key));

/** Joins stored lines with the catalogue. Drops anything no longer sold. */
export function resolveLines(lines) {
  return lines.flatMap((l) => {
    if (l.custom) return [{ ...l, name: l.custom.name, price: l.custom.price, image: l.custom.image, detail: l.custom.detail, stock: 10, href: "/studio" }];
    const p = getProduct(l.id);
    return p ? [{ ...l, product: p, name: p.name, price: p.price, image: p.photo, detail: l.size ? `Size ${l.size}` : p.categoryName, stock: p.stock, href: `/products/${p.slug}` }] : [];
  });
}

export function useCart(method = "standard") {
  const lines = resolveLines(useStore(cartStore));
  const { promo, giftWrap, note } = useStore(checkoutStore);
  return { lines, promo, giftWrap, note, totals: orderTotals(lines, { promo, giftWrap, method }) };
}

export function applyPromo(raw) {
  const code = raw.trim().toUpperCase();
  const { subtotal } = orderTotals(resolveLines(cartStore.get()));
  const error = promoError(code, subtotal);
  if (!error) checkoutStore.set((c) => ({ ...c, promo: code }));
  return error;
}
export const patchCheckout = (patch) => checkoutStore.set((c) => ({ ...c, ...patch }));

/* ---------- lists ---------- */

export function toggleWish(product) {
  const has = wishStore.get().includes(product.id);
  wishStore.set((w) => (has ? w.filter((id) => id !== product.id) : [product.id, ...w]));
  toast(has ? `${product.name} removed from your wishlist` : `${product.name} saved to your wishlist`, has ? undefined : { label: "View", href: "/wishlist" });
}

export function toggleCompare(product) {
  const list = compareStore.get();
  if (list.includes(product.id)) return compareStore.set(list.filter((id) => id !== product.id));
  if (list.length >= 4) return toast("You can compare four products at a time", { label: "Compare", href: "/compare" });
  compareStore.set([...list, product.id]);
  toast(`${product.name} added to compare`, { label: "Compare", href: "/compare" });
}

export const markViewed = (id) => recentStore.set((r) => [id, ...r.filter((x) => x !== id)].slice(0, 12));

export function toggleAlert(product) {
  const has = alertsStore.get().includes(product.id);
  alertsStore.set((a) => (has ? a.filter((x) => x !== product.id) : [...a, product.id]));
  toast(has ? "Reminder removed" : `We'll flag ${product.name} in your account when it's back`);
}

/* ---------- account ---------- */

export function useMoney() {
  const { currency } = useStore(settingsStore);
  return (usd) => formatMoney(usd, currency);
}

export const signOut = () => userStore.set(null);

/** Password is checked for length only and never kept anywhere. */
export function signIn({ email, name }) {
  const previous = userStore.get();
  userStore.set({ name: name || previous?.name || email.split("@")[0], email, since: previous?.since ?? new Date().toISOString() });
}

/* ---------- orders ---------- */

export const stages = ["Order placed", "Packed", "On its way", "Out for delivery", "Delivered"];
/** Demo orders move one stage a minute so tracking has something to show. */
export const stageOf = (order, now) => (order.cancelled ? -1 : Math.min(stages.length - 1, Math.max(0, Math.floor((now - order.placed) / 60000))));

export function placeOrder({ contact, address, method, payment }) {
  const lines = resolveLines(cartStore.get());
  const { promo, giftWrap, note } = checkoutStore.get();
  const placed = Date.now();
  const order = {
    id: `SC-${placed.toString(36).slice(-6).toUpperCase()}`,
    placed, contact, address, method, payment, note, promo,
    lines: lines.map(({ key, id, size, qty, name, price, image, detail, custom }) => ({ key, id, size, qty, name, price, image, detail, custom })),
    totals: orderTotals(lines, { promo, giftWrap, method }),
  };
  ordersStore.set((o) => [order, ...o]);
  clearCart();
  checkoutStore.set({ promo: null, giftWrap: false, note: "" });
  return order;
}

export const cancelOrder = (id) => ordersStore.set((o) => o.map((x) => (x.id === id ? { ...x, cancelled: true } : x)));

export function reorder(order) {
  let added = 0;
  for (const l of order.lines) {
    if (l.custom) cartStore.set((c) => [...c, { key: `custom:${Date.now()}-${added}`, qty: l.qty, custom: l.custom }]);
    else if (!addToCart(getProduct(l.id), { size: l.size, qty: l.qty, silent: true })) continue;
    added++;
  }
  toast(added ? "Those items are back in your bag" : "Everything in that order is sold out");
  if (added) openPanel("cart");
}
