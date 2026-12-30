"use client";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { PiPlus } from "react-icons/pi";
import { faqs } from "@/data/content";
import PageHead from "@/components/ui/PageHead";
import { Reveal } from "@/components/ui/Motion";

export default function Faq() {
  const [q, setQ] = useState("");
  const words = q.toLowerCase().trim();
  const groups = faqs.map((g) => ({ ...g, items: g.items.filter((i) => i.join(" ").toLowerCase().includes(words)) })).filter((g) => g.items.length);
  return (
    <>
      <PageHead title="Questions, answered" text="Delivery, returns, sizes and how this demo works."><input className="field max-w-md" type="search" placeholder="Search the answers" aria-label="Search the answers" value={q} onChange={(e) => setQ(e.target.value)} /></PageHead>
      <div className="wrap grid max-w-5xl gap-14 pt-10">
        {groups.map((g) => <Reveal key={g.topic} className="grid gap-4 md:grid-cols-[14rem_1fr]"><h2 className="h3">{g.topic}</h2><div>{g.items.map(([question, text]) => <details key={question} className="group border-t border-line py-4 last:border-b" open={words.length > 2 || undefined}><summary className="flex items-center justify-between gap-4 text-lg font-semibold">{question}<PiPlus className="shrink-0 transition-transform duration-300 group-open:rotate-45" /></summary><p className="max-w-prose pt-3 text-muted">{text}</p></details>)}</div></Reveal>)}
        {!groups.length && <p role="status" className="text-lg">Nothing about &quot;{q}&quot; here. <Link className="link font-semibold" href="/contact">Ask us directly</Link>.</p>}
      </div>
    </>
  );
}
