"use client";
import Link from "@/components/ui/Link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { PiCheck, PiCreditCard, PiMoney } from "react-icons/pi";
import { shippingMethods } from "@/lib/pricing";
import { addressStore, placeOrder, useCart, useMoney, userStore } from "@/lib/shop";
import { useMounted, useStore } from "@/lib/store";
import { cardOk, emailOk, expiryOk, formatCard, formatExpiry } from "@/lib/validate";
import { LineImage } from "@/components/layout/Panels";
import { Empty } from "@/components/ui/Bits";
import Field from "@/components/ui/Field";
import { PromoForm, Totals } from "./CartView";

const steps = ["Address", "Delivery", "Payment", "Review"];
const fields = [["email", "name", "line1", "city", "zip", "country"], ["method"], ["pay", "card", "expiry", "cvc"], []];

function CardFace({ number, name, expiry, flipped }) {
  return (
    <div className="mx-auto w-full max-w-sm [perspective:1000px]" aria-hidden>
      <div className="relative aspect-[1.6] transition-transform duration-500 [transform-style:preserve-3d]" style={{ transform: `rotateY(${flipped ? 180 : 0}deg)` }}>
        <div className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[22px] bg-[#07536a] p-5 text-white [backface-visibility:hidden]">
          <span className="absolute -right-10 -top-14 h-44 w-44 rounded-full bg-sun" /><span className="absolute inset-x-0 bottom-0 h-1/3 bg-[#0b6f89]" />
          <span className="display relative text-xl">SunCart</span>
          <span className="relative text-xl tracking-wider tabular-nums">{(number || "").padEnd(19, "•").replace(/(.{4})•/g, "$1 ").slice(0, 19)}</span>
          <span className="relative flex justify-between text-sm"><span className="truncate">{name || "Your name"}</span><span>{expiry || "MM / YY"}</span></span>
        </div>
        <div className="absolute inset-0 rounded-[22px] bg-[#0b6f89] pt-7 [backface-visibility:hidden] [transform:rotateY(180deg)]"><div className="h-10 bg-[#02141c]" /><div className="ml-auto mr-6 mt-6 h-9 w-24 rounded bg-white" /></div>
      </div>
    </div>
  );
}

export default function CheckoutView() {
  const mounted = useMounted();
  if (!mounted) return <div className="wrap grid gap-6 pt-32"><div className="skeleton h-16 w-72 rounded-2xl" /><div className="skeleton h-96 rounded-[24px]" /></div>;
  return <Checkout />;
}

function Checkout() {
  const router = useRouter();
  const user = useStore(userStore);
  const saved = useStore(addressStore);
  const [step, setStep] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [placing, setPlacing] = useState(false);
  const top = useRef(null);
  const money = useMoney();
  const { register, trigger, watch, setValue, getValues, formState: { errors } } = useForm({ mode: "onTouched", defaultValues: { email: user?.email ?? "", name: user?.name ?? "", country: "Bangladesh", method: "standard", pay: "card", card: "", expiry: "", cvc: "", ...saved[0] } });
  // eslint-disable-next-line react-hooks/incompatible-library -- react-hook-form's watch is meant to run every render
  const v = watch();
  const { lines, totals } = useCart(v.method);

  const go = (n) => {
    setStep(n);
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const next = async () => {
    if (await trigger(fields[step], { shouldFocus: true })) go(step + 1);
  };
  const submit = () => {
    const d = getValues();
    setPlacing(true);
    setTimeout(() => {
      const address = { name: d.name, line1: d.line1, city: d.city, zip: d.zip, country: d.country };
      // Only the last four digits are kept.
      const order = placeOrder({ contact: { email: d.email, name: d.name }, address, method: d.method, payment: d.pay === "card" ? `Card ending ${d.card.slice(-4)}` : "Cash on delivery" });
      if (!addressStore.get().some((a) => a.line1 === address.line1)) addressStore.set((a) => [...a, address]);
      router.push(`/checkout/success?order=${order.id}`);
    }, 1400);
  };

  if (!lines.length && !placing) return <div className="wrap pt-32"><Empty title="Nothing to check out" text="Your bag is empty."><Link className="btn btn-sun" href="/products">Shop everything</Link></Empty></div>;
  const method = shippingMethods.find((m) => m.id === v.method);
  const need = (message) => ({ required: message });

  return (
    <div ref={top} className="wrap scroll-mt-20 pt-32">
      <h1 className="h2">Check out</h1>
      <ol className="mb-10 mt-7 flex gap-2" aria-label="Steps">
        {steps.map((s, i) => (
          <li key={s} className="flex-1" aria-current={i === step ? "step" : undefined}>
            <button className="w-full text-left disabled:cursor-default" disabled={i >= step || placing} onClick={() => go(i)}>
              <span className="block h-1.5 overflow-hidden rounded-full bg-raise"><span className="grow block h-full origin-left bg-sun" style={{ transform: `scaleX(${i <= step ? 1 : 0})` }} /></span>
              <span className={`mt-2 flex items-center gap-1.5 text-sm sm:text-base ${i <= step ? "font-semibold" : "text-muted"}`}>{i < step && <PiCheck className="pop" />}{s}</span>
            </button>
          </li>
        ))}
      </ol>
      <div className="grid items-start gap-10 lg:grid-cols-[1fr_24rem]">
        <form className="overflow-hidden p-1" noValidate onSubmit={(e) => { e.preventDefault(); if (step < 3) next(); else submit(); }}>
          <>
            <div key={step} className="enter">
              {step === 0 && (
                <div className="grid gap-4 sm:grid-cols-2">
                  {saved.length > 0 && <div className="flex flex-wrap gap-2 sm:col-span-2">{saved.map((a) => <button type="button" key={a.line1} className="chip" aria-pressed={v.line1 === a.line1} onClick={() => Object.entries(a).forEach(([k, x]) => setValue(k, x, { shouldValidate: true }))}>{a.line1}, {a.city}</button>)}</div>}
                  <Field className="sm:col-span-2" label="Email" type="email" autoComplete="email" error={errors.email} {...register("email", { ...need("Enter your email"), validate: (x) => emailOk(x) || "That email doesn't look right" })} />
                  <Field className="sm:col-span-2" label="Full name" autoComplete="name" error={errors.name} {...register("name", need("Enter your name"))} />
                  <Field className="sm:col-span-2" label="Street address" autoComplete="street-address" error={errors.line1} {...register("line1", need("Enter your street address"))} />
                  <Field label="City" autoComplete="address-level2" error={errors.city} {...register("city", need("Enter your city"))} />
                  <Field label="Postcode" autoComplete="postal-code" error={errors.zip} {...register("zip", need("Enter your postcode"))} />
                  <label className="grid gap-1.5 font-semibold sm:col-span-2">Country<select className="field font-normal" autoComplete="country-name" {...register("country")}>{["Bangladesh", "Canada", "France", "Germany", "India", "Italy", "Portugal", "Spain", "United Kingdom", "United States"].map((c) => <option key={c}>{c}</option>)}</select></label>
                </div>
              )}
              {step === 1 && (
                <fieldset className="grid gap-3"><legend className="h3 display mb-4">How should it get to you?</legend>
                  {shippingMethods.map((m) => <label key={m.id} className="flex items-center gap-4 rounded-[20px] border-2 border-line p-5 transition-colors has-checked:border-ink has-checked:bg-surface has-focus-visible:outline-3 has-focus-visible:outline-sea"><input type="radio" value={m.id} className="h-5 w-5 accent-[var(--sea)]" {...register("method")} /><span className="flex-1"><span className="block font-semibold">{m.name}</span><span className="text-muted">{m.eta}</span></span><span className="font-semibold">{m.price === 0 || (m.id === "standard" && v.method === "standard" && totals.shipping === 0) ? "Free" : money(m.price)}</span></label>)}
                </fieldset>
              )}
              {step === 2 && (
                <div className="grid gap-6">
                  <p className="rounded-2xl bg-raise p-4 text-sm"><strong>Demo payment.</strong> Don&apos;t enter a real card. Use the test number 4242 4242 4242 4242 with any future date.</p>
                  <div className="flex flex-wrap gap-2">{[["card", "Card", PiCreditCard], ["cash", "Cash on delivery", PiMoney]].map(([id, name, Icon]) => <button type="button" key={id} className="chip" aria-pressed={v.pay === id} onClick={() => setValue("pay", id)}><Icon className="text-lg" />{name}</button>)}</div>
                  {v.pay === "card" ? (
                    <><CardFace number={v.card} name={v.name} expiry={v.expiry} flipped={flipped} />
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field className="sm:col-span-2" label="Card number" inputMode="numeric" autoComplete="off" placeholder="4242 4242 4242 4242" error={errors.card} {...register("card", { validate: (x) => getValues("pay") !== "card" || cardOk(x) || "Check the card number", onChange: (e) => setValue("card", formatCard(e.target.value)) })} />
                        <Field label="Expiry" inputMode="numeric" autoComplete="off" placeholder="MM / YY" error={errors.expiry} {...register("expiry", { validate: (x) => getValues("pay") !== "card" || expiryOk(x) || "Use a future date, like 08 / 29", onChange: (e) => setValue("expiry", formatExpiry(e.target.value)) })} />
                        <Field label="Security code" inputMode="numeric" autoComplete="off" maxLength={4} placeholder="123" error={errors.cvc} onFocus={() => setFlipped(true)} {...register("cvc", { validate: (x) => getValues("pay") !== "card" || /^\d{3,4}$/.test(x) || "3 or 4 digits", onBlur: () => setFlipped(false) })} />
                      </div></>
                  ) : <p className="text-lg">Pay the courier when it arrives. Please have the exact amount ready.</p>}
                </div>
              )}
              {step === 3 && (
                <dl className="divide-y divide-line border-y border-line">
                  {[["Send to", `${v.name}, ${v.line1}, ${v.city} ${v.zip}, ${v.country}`, 0], ["Contact", v.email, 0], ["Delivery", `${method.name}. ${method.eta}`, 1], ["Payment", v.pay === "card" ? `Card ending ${v.card.slice(-4)}` : "Cash on delivery", 2]].map(([k, text, s]) => <div key={k} className="flex items-start gap-4 py-5"><dt className="w-24 shrink-0 text-muted">{k}</dt><dd className="flex-1 font-medium">{text}</dd><button type="button" className="link text-sm" aria-label={`Change ${k.toLowerCase()}`} onClick={() => go(s)}>Change</button></div>)}
                </dl>
              )}
            </div>
          </>
          <div className="mt-8 flex gap-3">
            {step > 0 && <button type="button" className="btn btn-line" disabled={placing} onClick={() => go(step - 1)}>Back</button>}
            <button className="btn btn-sun min-w-52" disabled={placing}>{placing ? <><span className="h-5 w-5 animate-spin rounded-full border-[3px] border-on-sun border-t-transparent" /> Placing order</> : step < 3 ? `Continue to ${steps[step + 1].toLowerCase()}` : `Place order, ${money(totals.total)}`}</button>
          </div>
        </form>
        <aside aria-label="Order summary" className="panel grid gap-5 p-6 lg:sticky lg:top-28">
          <ul className="grid max-h-72 gap-3 overflow-y-auto">{lines.map((l) => <li key={l.key} className="flex items-center gap-3"><LineImage line={l} size={56} /><span className="min-w-0 flex-1"><span className="block truncate font-semibold">{l.name}</span><span className="text-sm text-muted">{l.detail}, qty {l.qty}</span></span><span className="tabular-nums">{money(l.price * l.qty)}</span></li>)}</ul>
          <PromoForm /><Totals totals={totals} known />
        </aside>
      </div>
    </div>
  );
}
