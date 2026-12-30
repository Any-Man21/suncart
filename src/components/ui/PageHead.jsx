import Prop from "./Prop";
import Waves from "./Waves";
import { Reveal, Words } from "./Motion";

/** Opening of the inner pages: a sun setting behind a moving sea. */
export default function PageHead({ title, text, children }) {
  return (
    <section className="live relative overflow-hidden bg-raise pt-24 md:pt-28">
      <div className="bob absolute bottom-2 right-6 h-28 w-28 rounded-full bg-sun md:bottom-auto md:right-[8%] md:top-24 md:h-40 md:w-40" aria-hidden />
      <div className="wrap relative">
        <Words as="h1" text={title} className="h1 max-w-4xl" />
        {text && <Reveal delay={0.25} className="mt-4 max-w-xl text-lg text-muted">{text}</Reveal>}
        {children && <Reveal delay={0.35} className="mt-7">{children}</Reveal>}
      </div>
      <Prop name="ring" className="bottom-6 right-[30%] hidden w-36 md:block" />
      <Prop name="ball" className="bottom-7 right-[6%] hidden w-16 md:block" bounce />
      <Waves className="pointer-events-none mt-6" color="var(--bg)" height={64} />
    </section>
  );
}
