const digits = (v) => v.replace(/\D/g, "");

/** Luhn check, so mistyped numbers are caught without a payment service. */
export function cardOk(value) {
  const d = digits(value);
  if (d.length < 13 || d.length > 19) return false;
  let sum = 0;
  for (let i = 0; i < d.length; i++) {
    let n = +d[d.length - 1 - i];
    if (i % 2) n = n > 4 ? n * 2 - 9 : n * 2;
    sum += n;
  }
  return sum % 10 === 0;
}

export function expiryOk(value, now = new Date()) {
  const m = value.match(/^(\d{2})\s*\/\s*(\d{2})$/);
  if (!m || +m[1] < 1 || +m[1] > 12) return false;
  return new Date(2000 + +m[2], +m[1], 1) > now;
}

export const emailOk = (v) => /^\S+@\S+\.\S{2,}$/.test(v);
export const formatCard = (v) => digits(v).slice(0, 19).replace(/(.{4})(?=.)/g, "$1 ");
export const formatExpiry = (v) => digits(v).slice(0, 4).replace(/^(\d{2})(?=\d)/, "$1 / ");
