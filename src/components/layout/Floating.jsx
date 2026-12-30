"use client";
import Image from "next/image";
import Link from "@/components/ui/Link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { PiArrowUp, PiChatCircleDots, PiPaperPlaneTilt, PiX } from "react-icons/pi";
import { getProduct, search } from "@/data/products";
import { compareStore, dismissToast, openPanel, setChat, toastStore, toggleCompare, uiStore } from "@/lib/shop";
import { useScroll } from "@/lib/scroll";
import { useStore } from "@/lib/store";

export function Toaster() {
  const toasts = useStore(toastStore);
  const ref = useRef(null);
  useEffect(() => {
    // Re-open on each toast so it sits above any open dialog.
    const el = ref.current;
    if (!el.showPopover) return;
    if (el.matches(":popover-open")) el.hidePopover();
    if (toasts.length) el.showPopover();
  }, [toasts]);
  return (
    <div ref={ref} popover="manual" role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 top-auto m-0 mx-auto w-full max-w-md border-0 bg-transparent px-4">
      <>
        {toasts.map((t) => (
          <div key={t.id} className="enter pointer-events-auto mb-2 flex items-center justify-between gap-3 rounded-2xl bg-ink py-3 pl-5 pr-3 text-bg shadow-lift">
            <span className="text-sm">{t.message}</span>
            {t.action?.href ? <Link className="link shrink-0 text-sm font-semibold" href={t.action.href}>{t.action.label}</Link>
              : t.action ? <button className="link shrink-0 text-sm font-semibold" onClick={() => { if (t.action.panel) openPanel(t.action.panel); else t.action.run(); dismissToast(t.id); }}>{t.action.label}</button> : null}
          </div>
        ))}
      </>
    </div>
  );
}

export function CompareBar() {
  const items = useStore(compareStore).map(getProduct).filter(Boolean);
  const path = usePathname();
  const show = items.length > 0 && !["/compare", "/checkout"].includes(path);
  return (
    <>
      {show && (
        <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full bg-surface p-2 shadow-lift">
          {items.map((p) => (
            <button key={p.id} className="group relative h-11 w-11 overflow-hidden rounded-full" onClick={() => toggleCompare(p)} aria-label={`Remove ${p.name} from compare`}>
              <Image src={p.photo} alt="" fill sizes="44px" className="object-cover" /><span className="absolute inset-0 grid place-items-center bg-black/60 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"><PiX /></span>
            </button>
          ))}
          <Link href="/compare" className="btn btn-sm btn-ink">Compare {items.length}</Link>
        </div>
      )}
    </>
  );
}

export function BackToTop() {
  const [show, setShow] = useState(false);
  useScroll((y) => setShow(y > 1400));
  return (
    <button inert={!show} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className={`icon-btn no-print !fixed bottom-20 right-4 z-40 !bg-surface shadow-lift transition duration-300 ${show ? "" : "translate-y-6 opacity-0"}`}><PiArrowUp /></button>
  );
}

const replies = [
  [/track|where.*order|arriv/i, "You can follow an order with its number.", ["/track", "Track an order"]],
  [/return|refund|exchange/i, "Unused items can come back within 60 days for a full refund. Start from the order in your account.", ["/account?tab=orders", "Your orders"]],
  [/deliver|ship/i, "Standard takes 3 to 5 days and is free from $100. Express is next working day.", ["/help/delivery", "Delivery details"]],
  [/size|fit/i, "Every product with sizes has a guide beside the size buttons. Between sizes, go up.", ["/help/sizes", "Size guide"]],
  [/code|discount|promo|coupon/i, "Try SUNNY10 for 10% off, or SPLASH20 for $20 off orders over $150.", ["/deals", "See the deals"]],
  [/custom|design|studio/i, "You can build your own pair in 3D.", ["/studio", "Open the studio"]],
  [/human|person|agent|call|email/i, "Leave a message on the contact page and we'll take it from there.", ["/contact", "Contact us"]],
  [/^(hi|hello|hey)\b/i, "Hello! Ask about delivery, returns or sizes, or tell me what you want to find."],
];

function answer(text) {
  const known = replies.find(([re]) => re.test(text));
  if (known) return { from: "bot", text: known[1], link: known[2] };
  const cleaned = text.replace(/\b(i|need|want|a|an|the|some|for|show|me|find|looking|do|you|have|any|please|to|is|there)\b|[?.!,]/gi, " ");
  const items = search(cleaned, 3);
  if (items.length) return { from: "bot", text: "Here's what I found:", items };
  return { from: "bot", text: "I can help with delivery, returns, sizes and finding products. Try \"straw hat\" or \"where is my order\"." };
}

export function Chat() {
  const open = useStore(uiStore).chat;
  const [log, setLog] = useState([{ from: "bot", text: "Hi, I'm the SunCart helper. I answer from a short list, so keep it simple." }]);
  const [typing, setTyping] = useState(false);
  const [text, setText] = useState("");
  const end = useRef(null);
  const path = usePathname();
  useEffect(() => {
    end.current?.scrollTo({ top: end.current.scrollHeight, behavior: "smooth" });
  }, [log, typing, open]);
  const send = (value) => {
    if (!value.trim() || typing) return;
    setLog((l) => [...l, { from: "me", text: value }]);
    setText("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setLog((l) => [...l, answer(value)]);
    }, 700);
  };
  if (path === "/checkout") return null;
  return (
    <div className="no-print fixed bottom-4 right-4 z-40" onKeyDown={(e) => e.key === "Escape" && setChat(false)}>
      <>
        {open && (
          <section aria-label="Shop helper" className="enter absolute bottom-16 right-0 flex h-[28rem] max-h-[70dvh] w-[min(22rem,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden rounded-[24px] bg-surface shadow-lift">
            <h2 className="bg-sun p-4 text-lg text-on-sun">Shop helper</h2>
            <div ref={end} className="flex-1 space-y-3 overflow-y-auto p-4" aria-live="polite">
              {log.map((m, i) => (
                <div key={i} className={`enter w-fit max-w-[85%] rounded-2xl px-4 py-2.5 text-[0.95rem] ${m.from === "me" ? "ml-auto bg-ink text-bg" : "bg-raise"}`}>
                  {m.text}
                  {m.link && <Link className="link mt-1 block font-semibold" href={m.link[0]}>{m.link[1]}</Link>}
                  {m.items?.map((p) => <Link key={p.id} className="link mt-1 block font-semibold" href={`/products/${p.slug}`}>{p.name}</Link>)}
                </div>
              ))}
              {typing && <div className="flex w-fit gap-1.5 rounded-2xl bg-raise p-4" aria-label="Typing">{[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${i * 0.12}s` }} />)}</div>}
              {log.length === 1 && <div className="flex flex-wrap gap-2">{["Where is my order?", "How do returns work?", "Show me straw hats"].map((s) => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}</div>}
            </div>
            <form className="flex gap-2 border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); send(text); }}>
              <input className="field" value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask something" aria-label="Your message" /><button className="icon-btn shrink-0 !bg-sun !text-on-sun" aria-label="Send"><PiPaperPlaneTilt /></button>
            </form>
          </section>
        )}
      </>
      <button className="icon-btn ml-auto !h-13 !w-13 !bg-ink !text-2xl text-bg shadow-lift" aria-expanded={open} aria-label={open ? "Close helper" : "Open helper"} onClick={() => setChat(!open)}>{open ? <PiX /> : <PiChatCircleDots />}</button>
    </div>
  );
}
