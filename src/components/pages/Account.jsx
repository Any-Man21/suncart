"use client";
import Link from "@/components/ui/Link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { getProduct } from "@/data/products";
import { addressStore, alertsStore, cancelOrder, ordersStore, reorder, signIn, signOut, stages, toast, toggleAlert, useMoney, userStore } from "@/lib/shop";
import { useMounted, useStore } from "@/lib/store";
import { emailOk } from "@/lib/validate";
import { Empty } from "@/components/ui/Bits";
import Field from "@/components/ui/Field";
import { Words } from "@/components/ui/Motion";
import Sheet from "@/components/ui/Sheet";
import { LineImage } from "@/components/layout/Panels";
import OrderProgress, { useStage } from "./OrderProgress";

function SignIn({ join }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [show, setShow] = useState(false);
  return (
    <div className="grid min-h-dvh items-center gap-10 bg-raise pt-24 lg:grid-cols-2 lg:pt-0">
      <div className="relative hidden h-full overflow-hidden bg-[#8edcf0] lg:block" aria-hidden><div className="bob absolute left-1/2 top-1/4 -ml-36 h-72 w-72 rounded-full bg-sun" /><div className="absolute inset-x-0 bottom-0 h-2/5 bg-[#0b6f89]" />{[0, 1, 2].map((i) => <div key={i} className="bob absolute bottom-[34%] h-24 w-24 rounded-full border-[22px] border-white" style={{ left: `${18 + i * 27}%`, bottom: `${30 - i * 9}%`, borderColor: ["#ff5a36", "#fff", "#ffc52e"][i], animationDelay: `${i * -1.3}s` }} />)}</div>
      <div className="mx-auto w-full max-w-md px-5 pb-16 lg:pt-24">
        <h1 className="h2 mb-3">{join ? "Join SunCart" : "Welcome back"}</h1>
        <p className="mb-7 text-muted">This is a demo account kept in your browser. Any email works. Please don&apos;t use a real password. It is never saved.</p>
        <form className="grid gap-4" noValidate onSubmit={handleSubmit((d) => { signIn({ email: d.email, name: d.name?.trim() }); toast(`Hello, ${d.name || d.email.split("@")[0]}`); })}>
          {join && <Field label="Name" autoComplete="name" error={errors.name} {...register("name", { required: "Enter your name" })} />}
          <Field label="Email" type="email" autoComplete="email" error={errors.email} {...register("email", { required: "Enter your email", validate: (v) => emailOk(v) || "That email doesn't look right" })} />
          <Field label="Password" type={show ? "text" : "password"} autoComplete="off" error={errors.password} {...register("password", { required: "Enter any password", minLength: { value: 6, message: "Use at least 6 characters" } })} />
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="h-4 w-4 accent-[var(--sea)]" checked={show} onChange={(e) => setShow(e.target.checked)} /> Show password</label>
          <button className="btn btn-sun">{join ? "Create account" : "Sign in"}</button>
        </form>
        <p className="mt-6">{join ? "Already have one? " : "New here? "}<Link className="link font-semibold" href={join ? "/account" : "/account?mode=join"}>{join ? "Sign in" : "Create an account"}</Link></p>
      </div>
    </div>
  );
}

function OrderCard({ order }) {
  const [open, setOpen] = useState(false);
  const stage = useStage(order);
  const money = useMoney();
  return (
    <li className="panel p-5 md:p-6">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3"><div className="flex -space-x-5">{order.lines.slice(0, 3).map((l) => <span key={l.key} className="rounded-2xl ring-4 ring-surface"><LineImage line={l} size={56} /></span>)}</div><div className="mr-auto"><p className="font-semibold">{order.id}</p><p className="text-sm text-muted">{new Date(order.placed).toLocaleDateString("en-GB", { dateStyle: "medium" })}, {order.totals.count} item{order.totals.count > 1 && "s"}, {money(order.totals.total)}</p></div><span className="rounded-full bg-raise px-4 py-1.5 text-sm font-semibold">{stage < 0 ? "Cancelled" : stages[stage]}</span></div>
      <div className="mt-4 flex flex-wrap gap-2"><button className="btn btn-sm btn-line" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide progress" : "Track"}</button><button className="btn btn-sm btn-line" onClick={() => reorder(order)}>Order again</button><Link className="btn btn-sm btn-line" href={`/checkout/success?order=${order.id}`}>Receipt</Link>{stage >= 0 && stage < 2 && <button className="btn btn-sm text-coral" onClick={() => { cancelOrder(order.id); toast(`${order.id} cancelled`); }}>Cancel</button>}</div>
      <>{open && <div className="enter overflow-hidden"><div className="pt-6"><OrderProgress order={order} /></div></div>}</>
    </li>
  );
}

function AddressForm({ onDone }) {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const need = (m) => ({ required: m });
  return <form className="grid gap-4 px-6 pb-7" noValidate onSubmit={handleSubmit((a) => { addressStore.set((x) => [...x.filter((y) => y.line1 !== a.line1), a]); onDone(); })}><Field label="Full name" autoComplete="name" error={errors.name} {...register("name", need("Enter a name"))} /><Field label="Street address" autoComplete="street-address" error={errors.line1} {...register("line1", need("Enter a street address"))} /><div className="grid grid-cols-2 gap-4"><Field label="City" error={errors.city} {...register("city", need("Enter a city"))} /><Field label="Postcode" error={errors.zip} {...register("zip", need("Enter a postcode"))} /></div><Field label="Country" defaultValue="Bangladesh" error={errors.country} {...register("country", need("Enter a country"))} /><button className="btn btn-sun">Save address</button></form>;
}

const tabs = [["overview", "Overview"], ["orders", "Orders"], ["addresses", "Addresses"], ["alerts", "Reminders"], ["profile", "Profile"]];

function Dashboard({ user, tab }) {
  const orders = useStore(ordersStore);
  const addresses = useStore(addressStore);
  const alerts = useStore(alertsStore).map(getProduct).filter(Boolean);
  const [adding, setAdding] = useState(false);
  const router = useRouter();
  const points = Math.round(orders.filter((o) => !o.cancelled).reduce((n, o) => n + o.totals.subtotal - o.totals.discount, 0));
  const goal = [250, 750, 1500].find((g) => points < g);
  const level = points >= 1500 ? "High Noon" : points >= 750 ? "Golden Hour" : points >= 250 ? "Morning Sun" : "First Light";
  const none = <Empty title="No orders yet" text="When you place one it will show up here."><Link className="btn btn-sun" href="/products">Shop everything</Link></Empty>;
  return (
    <div className="wrap pt-32">
      <Words as="h1" key={user.name} text={`Hello, ${user.name.split(" ")[0]}`} className="h1" />
      <div className="mt-10 grid gap-10 lg:grid-cols-[13rem_1fr]">
        <nav aria-label="Account" className="no-bar flex gap-1 self-start overflow-x-auto lg:sticky lg:top-28 lg:flex-col">
          {tabs.map(([id, name]) => <Link key={id} href={`/account?tab=${id}`} replace scroll={false} aria-current={tab === id ? "page" : undefined} className="relative shrink-0 rounded-full px-5 py-2.5 font-semibold aria-[current=page]:text-bg">{tab === id && <span className="absolute inset-0 rounded-full bg-ink" />}<span className="relative">{name}</span></Link>)}
          <button className="shrink-0 px-5 py-2.5 text-left text-muted hover:text-ink" onClick={() => { signOut(); router.replace("/account"); }}>Sign out</button>
        </nav>
        <div key={tab} className="enter">
          {tab === "overview" && <div className="grid gap-8">
            <div className="relative overflow-hidden rounded-[28px] bg-[#07536a] p-7 text-white md:p-10"><span className="absolute right-[8%] h-44 w-44 rounded-full bg-sun" style={{ top: `${75 - Math.min(1, points / 1500) * 65}%` }} aria-hidden /><div className="relative"><p>Sun points</p><p className="display text-7xl tabular-nums">{points}</p><p className="mt-3 max-w-60"><strong>{level}</strong> member.{goal && ` ${goal - points} points to the next level.`}</p></div></div>
            <div><h2 className="h3 mb-4">Latest order</h2>{orders[0] ? <ul><OrderCard order={orders[0]} /></ul> : none}</div>
          </div>}
          {tab === "orders" && (orders.length ? <ul className="grid gap-4">{orders.map((o) => <OrderCard key={o.id} order={o} />)}</ul> : none)}
          {tab === "addresses" && <div className="grid gap-4 sm:grid-cols-2">{addresses.map((a) => <div key={a.line1} className="panel p-6"><address className="not-italic"><strong>{a.name}</strong><br />{a.line1}<br />{a.city} {a.zip}<br />{a.country}</address><button className="link mt-4 text-sm" onClick={() => addressStore.set((x) => x.filter((y) => y.line1 !== a.line1))}>Remove</button></div>)}<button className="min-h-40 rounded-[24px] border-2 border-dashed border-muted/50 font-semibold transition-colors hover:border-ink" onClick={() => setAdding(true)}>Add an address</button></div>}
          {tab === "alerts" && (alerts.length ? <ul className="grid gap-3">{alerts.map((p) => <li key={p.id} className="panel flex items-center gap-4 p-3"><LineImage line={{ image: p.photo }} size={64} /><div className="flex-1"><Link className="font-semibold hover:underline" href={`/products/${p.slug}`}>{p.name}</Link><p className="text-sm text-muted">{p.stock ? "Back in stock" : "Still sold out"}</p></div><button className="btn btn-sm btn-line" onClick={() => toggleAlert(p)}>Remove</button></li>)}</ul> : <Empty title="No reminders set" text="On a sold-out product, tap Tell me when it's back." />)}
          {tab === "profile" && <form className="panel grid max-w-lg gap-4 p-6 md:p-8" onSubmit={(e) => { e.preventDefault(); const d = new FormData(e.currentTarget); userStore.set({ ...user, name: d.get("name").trim() || user.name, email: d.get("email") }); toast("Profile saved"); }}><Field label="Name" name="name" required defaultValue={user.name} /><Field label="Email" name="email" type="email" required defaultValue={user.email} /><button className="btn btn-sun">Save changes</button></form>}
        </div>
      </div>
      <Sheet open={adding} onClose={() => setAdding(false)} side="center" title="New address" className="!max-w-lg">{adding && <AddressForm onDone={() => setAdding(false)} />}</Sheet>
    </div>
  );
}

export default function Account() {
  const params = useSearchParams();
  const mounted = useMounted();
  const user = useStore(userStore);
  if (!mounted) return <div className="wrap pt-32"><div className="skeleton h-20 w-80 rounded-2xl" /><div className="skeleton mt-10 h-96 rounded-[28px]" /></div>;
  if (!user) return <SignIn key={params.get("mode")} join={params.get("mode") === "join"} />;
  const tab = tabs.some(([id]) => id === params.get("tab")) ? params.get("tab") : "overview";
  return <Dashboard user={user} tab={tab} />;
}
