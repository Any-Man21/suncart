"use client";
import { useState } from "react";
import { PiStar, PiStarFill } from "react-icons/pi";
import { sampleReviews } from "@/data/content";
import { reviewStore, toast, userStore } from "@/lib/shop";
import { useStore } from "@/lib/store";
import { Stars } from "@/components/ui/Bits";
import { Words } from "@/components/ui/Motion";
import Sheet from "@/components/ui/Sheet";

function WriteReview({ product, onDone }) {
  const user = useStore(userStore);
  const [stars, setStars] = useState(0);
  const [error, setError] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    if (!stars) return setError(true);
    const data = new FormData(e.currentTarget);
    const review = { id: Date.now(), stars, name: data.get("name").trim(), title: data.get("title").trim(), text: data.get("text").trim(), mine: true };
    reviewStore.set((r) => ({ ...r, [product.id]: [review, ...(r[product.id] ?? [])] }));
    toast("Thanks, your review is up");
    onDone();
  };
  return (
    <form className="grid gap-4 px-6 pb-7" onSubmit={submit}>
      <div>
        <div className="flex gap-1" role="radiogroup" aria-label="Your rating">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" role="radio" aria-checked={stars === n} aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => { setStars(n); setError(false); }} className="p-1 text-4xl text-[#e39a00] transition-transform hover:scale-115 dark:text-sun">{n <= stars ? <PiStarFill className="pop" /> : <PiStar />}</button>)}</div>
        <p role="alert" className="min-h-6 text-sm font-semibold text-coral">{error && "Choose a rating first."}</p>
      </div>
      <label className="grid gap-1.5 font-semibold">Your name<input required name="name" defaultValue={user?.name} maxLength={40} className="field font-normal" /></label>
      <label className="grid gap-1.5 font-semibold">Headline<input required name="title" maxLength={70} className="field font-normal" /></label>
      <label className="grid gap-1.5 font-semibold">Your review<textarea required name="text" rows={4} maxLength={600} className="field font-normal" /></label>
      <button className="btn btn-sun">Post review</button>
    </form>
  );
}

export default function ProductReviews({ product }) {
  const own = useStore(reviewStore)[product.id] ?? [];
  const [writing, setWriting] = useState(false);
  const [only, setOnly] = useState(0);
  const samples = [0, 1, 2, 3].map((i) => sampleReviews[(product.id + i * 3) % sampleReviews.length]);
  const all = [...own, ...samples];
  const list = only ? all.filter((r) => r.stars === only) : all;
  const average = all.reduce((n, r) => n + r.stars, 0) / all.length;
  return (
    <section id="reviews" className="wrap grid gap-10 pt-24 lg:grid-cols-[20rem_1fr] lg:gap-16">
      <div className="self-start lg:sticky lg:top-28">
        <Words text="Reviews" className="h2" />
        <p className="mt-5 flex items-end gap-3"><span className="display text-6xl tabular-nums">{average.toFixed(1)}</span><span className="pb-1.5 text-muted">from {all.length} shown here</span></p>
        <div className="my-5 grid gap-1">
          {[5, 4, 3, 2, 1].map((n) => {
            const count = all.filter((r) => r.stars === n).length;
            return <button key={n} aria-pressed={only === n} disabled={!count} onClick={() => setOnly(only === n ? 0 : n)} className="flex items-center gap-3 rounded-lg px-2 py-1 text-sm hover:bg-raise disabled:opacity-50 aria-pressed:bg-raise aria-pressed:font-semibold"><span className="w-12 text-left">{n} star{n > 1 && "s"}</span><span className="h-2 flex-1 overflow-hidden rounded-full bg-raise"><span className="grow block h-full origin-left rounded-full bg-sun" style={{ transform: `scaleX(${count / all.length})` }} /></span><span className="w-4 tabular-nums">{count}</span></button>;
          })}
        </div>
        <button className="btn btn-ink" onClick={() => setWriting(true)}>Write a review</button>
        <p className="mt-4 text-sm text-muted">Reviews and ratings are samples for this demo, apart from any you add.</p>
      </div>
      <ul className="divide-y divide-line border-y border-line">
        <>
          {list.map((r) => (
            <li key={r.id ?? r.name} className="enter py-7">
              <Stars value={r.stars} /><h3 className="h3 mt-2">{r.title}</h3><p className="mt-2 max-w-prose">{r.text}</p>
              <p className="mt-3 flex items-center gap-4 text-sm text-muted">{r.name}{r.mine && <button className="link" onClick={() => reviewStore.set((s) => ({ ...s, [product.id]: s[product.id].filter((x) => x.id !== r.id) }))}>Delete mine</button>}</p>
            </li>
          ))}
        </>
      </ul>
      <Sheet open={writing} onClose={() => setWriting(false)} side="center" title={`Review ${product.name}`} className="!max-w-lg">{writing && <WriteReview product={product} onDone={() => setWriting(false)} />}</Sheet>
    </section>
  );
}
