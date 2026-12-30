"use client";
import Link from "@/components/ui/Link";
import { useSearchParams } from "next/navigation";
import { PiPrinter } from "react-icons/pi";
import { ordersStore, useMoney } from "@/lib/shop";
import { useMounted, useStore } from "@/lib/store";
import { Empty } from "@/components/ui/Bits";
import Sea from "@/components/three/Sea";
import { Words } from "@/components/ui/Motion";
import { Totals } from "@/components/shop/CartView";
import { LineImage } from "@/components/layout/Panels";
import OrderProgress from "./OrderProgress";

const bits = Array.from({ length: 28 }, (_, i) => ({ x: ((i * 37) % 100) - 50, turn: (i * 83) % 720, size: 8 + ((i * 5) % 12), delay: (i % 9) * 0.05, color: ["#ffc52e", "#ff5a36", "#ffffff", "#1391b5", "#ff8fab"][i % 5], round: i % 3 === 0 }));

export default function Success() {
  const id = useSearchParams().get("order");
  const mounted = useMounted();
  const order = useStore(ordersStore).find((o) => o.id === id);
  const money = useMoney();
  if (!mounted) return <div className="h-dvh" />;
  if (!order) return <div className="wrap pt-32"><Empty title="We can't find that order here" text="Orders are kept in the browser they were placed in."><Link className="btn btn-sun" href="/track">Track an order</Link></Empty></div>;
  return (
    <>
      <section className="no-print relative h-[62vh] min-h-[26rem] overflow-hidden">
        <Sea compact />
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>{bits.map((b, i) => <span key={i} className="toss absolute left-1/2 top-1/3" style={{ "--x": `${b.x}vw`, "--r": `${b.turn}deg`, animationDelay: `${b.delay}s`, width: b.size, height: b.round ? b.size : b.size * 0.5, background: b.color, borderRadius: b.round ? "50%" : 2 }} />)}</div>
        <div className="wrap relative pt-32"><Words as="h1" text="It's all yours." className="h1" delay={0.2} /><p className="mt-4 max-w-md text-lg font-medium">Thanks, {order.contact.name.split(" ")[0]}. Your order number is <strong>{order.id}</strong>.</p></div>
      </section>
      <section className="wrap grid items-start gap-10 pt-12 lg:grid-cols-[1fr_24rem]">
        <div className="grid gap-10">
          <div className="no-print"><OrderProgress order={order} /><p className="mt-5 text-sm text-muted">In this demo an order moves one step a minute. No email is sent.</p></div>
          <ul className="grid gap-4">{order.lines.map((l) => <li key={l.key} className="flex items-center gap-4 border-t border-line pt-4"><LineImage line={l} size={72} /><span className="flex-1"><span className="block font-semibold">{l.name}</span><span className="text-muted">{l.detail}, qty {l.qty}</span></span><span className="font-semibold tabular-nums">{money(l.price * l.qty)}</span></li>)}</ul>
        </div>
        <aside className="panel grid gap-5 p-6"><h2 className="h3">Order {order.id}</h2><Totals totals={order.totals} known /><address className="border-t border-line pt-4 not-italic text-muted">{order.address.name}<br />{order.address.line1}<br />{order.address.city} {order.address.zip}<br />{order.address.country}<br />{order.payment}</address><div className="no-print flex flex-wrap gap-2"><button className="btn btn-sm btn-line" onClick={() => window.print()}><PiPrinter /> Print receipt</button><Link className="btn btn-sm btn-ink" href="/products">Keep shopping</Link></div></aside>
      </section>
    </>
  );
}
