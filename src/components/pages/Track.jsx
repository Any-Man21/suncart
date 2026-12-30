"use client";
import Link from "@/components/ui/Link";
import { useRouter, useSearchParams } from "next/navigation";
import { ordersStore } from "@/lib/shop";
import { useStore } from "@/lib/store";
import PageHead from "@/components/ui/PageHead";
import { Reveal } from "@/components/ui/Motion";
import { LineImage } from "@/components/layout/Panels";
import OrderProgress from "./OrderProgress";

export default function Track() {
  const id = useSearchParams().get("order") ?? "";
  const router = useRouter();
  const orders = useStore(ordersStore);
  const order = orders.find((o) => o.id === id.trim().toUpperCase());
  return (
    <>
      <PageHead title="Where's my order?" text="Enter the number from your confirmation page. It starts with SC." />
      <section className="wrap max-w-4xl pt-6">
        <form key={id} className="flex flex-wrap gap-3 sm:flex-nowrap" onSubmit={(e) => { e.preventDefault(); router.replace(`/track?order=${encodeURIComponent(new FormData(e.currentTarget).get("order").trim())}`); }}><input name="order" required defaultValue={id} placeholder="SC-ABC123" aria-label="Order number" className="field uppercase" /><button className="btn btn-sun">Track it</button></form>
        {!id && orders.length > 0 && <div className="mt-6 flex flex-wrap items-center gap-2"><span className="text-muted">On this device:</span>{orders.slice(0, 4).map((o) => <Link key={o.id} className="chip" href={`/track?order=${o.id}`}>{o.id}</Link>)}</div>}
        <div role="status">
          {id && !order && <p className="mt-6 rounded-2xl bg-raise p-5">No order with the number <strong>{id}</strong> was placed in this browser. Check for typos, or <Link className="link" href="/contact">contact us</Link>.</p>}
          {order && <Reveal className="panel mt-10 p-6 md:p-10"><div className="mb-8 flex flex-wrap items-baseline justify-between gap-2"><h2 className="h3">{order.id}</h2><p className="text-muted">Placed {new Date(order.placed).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" })}</p></div><OrderProgress order={order} /><div className="mt-8 flex flex-wrap gap-3 border-t border-line pt-6">{order.lines.map((l) => <LineImage key={l.key} line={l} size={64} />)}</div></Reveal>}
        </div>
      </section>
    </>
  );
}
