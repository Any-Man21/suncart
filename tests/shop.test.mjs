import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { formatMoney, orderTotals, promoError } from "../src/lib/pricing.js";

const catalogue = JSON.parse(readFileSync(new URL("../src/data/catalogue.json", import.meta.url)));

test("catalogue has 100+ products with unique ids, slugs and photos", () => {
  assert.ok(catalogue.length >= 100);
  for (const k of ["id", "slug", "photo"]) assert.equal(new Set(catalogue.map((p) => p[k])).size, catalogue.length, k);
  for (const p of catalogue) assert.ok(!p.was || p.was > p.price, p.name);
});
test("standard delivery is charged below the threshold and free from it", () => {
  assert.equal(orderTotals([{ price: 99, qty: 1 }]).shipping, 7);
  assert.equal(orderTotals([{ price: 50, qty: 2 }]).shipping, 0);
});
test("express is always charged, an empty bag costs nothing", () => {
  assert.equal(orderTotals([{ price: 500, qty: 1 }], { method: "express" }).shipping, 16);
  assert.equal(orderTotals([], { giftWrap: true, method: "express" }).total, 0);
});
test("percentage promo comes off before tax and before the delivery threshold", () => {
  const t = orderTotals([{ price: 105, qty: 1 }], { promo: "SUNNY10" });
  assert.deepEqual([t.discount, t.shipping, t.tax, t.total], [10.5, 7, 7.56, 109.06]);
});
test("minimum-spend promo is dropped when the bag shrinks", () => {
  assert.equal(orderTotals([{ price: 160, qty: 1 }], { promo: "SPLASH20" }).discount, 20);
  assert.equal(orderTotals([{ price: 100, qty: 1 }], { promo: "SPLASH20" }).discount, 0);
  assert.match(promoError("SPLASH20", 100), /150/);
  assert.ok(promoError("NOPE", 100));
});
test("currency formatting", () => {
  assert.equal(formatMoney(45), "$45");
  assert.equal(formatMoney(45.5), "$45.50");
  assert.match(formatMoney(10, "GBP"), /£7\.90/);
});
test("card checks", async () => {
  const { cardOk, expiryOk, formatCard, formatExpiry } = await import("../src/lib/validate.js");
  assert.ok(cardOk("4242 4242 4242 4242"));
  assert.ok(!cardOk("4242 4242 4242 4241"));
  assert.ok(expiryOk("08 / 29", new Date(2026, 0, 1)));
  assert.ok(expiryOk("01 / 26", new Date(2026, 0, 15)));
  assert.ok(!expiryOk("12 / 25", new Date(2026, 0, 1)));
  assert.ok(!expiryOk("13 / 29"));
  assert.equal(formatCard("42424242424242429"), "4242 4242 4242 4242 9");
  assert.equal(formatExpiry("0829"), "08 / 29");
});
