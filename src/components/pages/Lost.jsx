"use client";
import Link from "@/components/ui/Link";
import { openPanel } from "@/lib/shop";
import Sea from "@/components/three/Sea";
import { Words } from "@/components/ui/Motion";

/** Full-screen sea used for missing pages and errors. */
export default function Lost({ title, text, children }) {
  return (
    <section className="relative -mb-24 h-dvh min-h-[34rem] overflow-hidden">
      <Sea compact />
      <div className="wrap pointer-events-none relative pt-32 md:pt-[17vh]"><Words as="h1" text={title} className="h1 max-w-3xl" /><p className="mt-4 max-w-md text-lg font-medium">{text}</p><div className="pointer-events-auto mt-6 flex w-fit flex-wrap gap-3">{children ?? <button className="btn btn-ink" onClick={() => openPanel("search")}>Search the shop</button>}<Link className="btn btn-line" href="/">Back to the beach</Link></div></div>
    </section>
  );
}
