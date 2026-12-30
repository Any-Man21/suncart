"use client";
import Link from "@/components/ui/Link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { PiPaperPlaneTilt } from "react-icons/pi";
import { stores } from "@/data/content";
import { setChat } from "@/lib/shop";
import { emailOk } from "@/lib/validate";
import Field from "@/components/ui/Field";
import PageHead from "@/components/ui/PageHead";
import { Reveal } from "@/components/ui/Motion";

export default function Contact() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const [sent, setSent] = useState(null);
  return (
    <>
      <PageHead title="Say hello" text="Questions about an order, a size or a very specific hat." />
      <section className="wrap grid gap-12 pt-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="panel overflow-hidden p-6 md:p-10">
          <>
            {sent ? (
              <div key="done" className="enter grid min-h-96 content-center justify-items-center gap-3 text-center" role="status"><span className="enter grid h-24 w-24 place-items-center rounded-full bg-sun text-5xl text-on-sun"><PiPaperPlaneTilt /></span><h2 className="h3 mt-3">Got it, {sent}</h2><p className="max-w-sm text-muted">In a live shop this would now be with the team. In the demo, nothing was sent.</p><button className="btn btn-line mt-2" onClick={() => setSent(null)}>Write another</button></div>
            ) : (
              <form key="form" noValidate className="grid gap-4 sm:grid-cols-2" onSubmit={handleSubmit((d) => { setSent(d.name.trim().split(" ")[0]); reset(); })}>
                <Field label="Name" autoComplete="name" error={errors.name} {...register("name", { required: "Enter your name" })} /><Field label="Email" type="email" autoComplete="email" error={errors.email} {...register("email", { required: "Enter your email", validate: (v) => emailOk(v) || "That email doesn't look right" })} />
                <label className="grid gap-1.5 font-semibold sm:col-span-2">What&apos;s it about?<select className="field font-normal" {...register("topic")}>{["An order", "A return", "Sizing", "Working together", "Something else"].map((o) => <option key={o}>{o}</option>)}</select></label>
                <div className="sm:col-span-2"><label htmlFor="message" className="mb-1.5 block font-semibold">Message</label><textarea id="message" rows={6} className="field" aria-invalid={!!errors.message} aria-describedby="message-e" {...register("message", { required: "Write a short message", minLength: { value: 10, message: "Tell us a little more" } })} /><p id="message-e" role="alert" className="mt-1 text-sm font-semibold text-coral">{errors.message?.message}</p></div>
                <button className="btn btn-sun w-fit">Send message</button>
              </form>
            )}
          </>
        </div>
        <Reveal className="grid content-start gap-8"><div><h2 className="h3">Quicker answers</h2><p className="my-3 text-muted">The helper can find products, sizes and delivery details straight away.</p><div className="flex flex-wrap gap-2"><button className="btn btn-ink" onClick={() => setChat(true)}>Open the helper</button><Link className="btn btn-line" href="/faq">Common questions</Link></div></div><ul className="divide-y divide-line border-y border-line">{stores.map((s) => <li key={s.city} className="py-5"><h3 className="h3">{s.city}</h3><p className="text-muted">{s.address}. Open {s.hours}.</p></li>)}</ul><p className="text-sm text-muted">Sample locations for this demo.</p></Reveal>
      </section>
    </>
  );
}
