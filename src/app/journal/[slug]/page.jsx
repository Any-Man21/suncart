import Image from "next/image";
import Link from "@/components/ui/Link";
import { notFound } from "next/navigation";
import Rail from "@/components/shop/Rail";
import { Reveal, Words } from "@/components/ui/Motion";
import { journal } from "@/data/content";
import { pick } from "@/data/products";

const find = async (params) => {
  const { slug } = await params;
  return journal.findIndex((a) => a.slug === slug);
};
export const generateStaticParams = () => journal.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const a = journal[await find(params)];
  return a ? { title: a.title, description: a.intro } : {};
}

export default async function Page({ params }) {
  const i = await find(params);
  if (i < 0) notFound();
  const a = journal[i];
  const next = journal[(i + 1) % journal.length];
  return (
    <article className="pt-32">
      <header className="wrap mx-auto max-w-4xl text-center"><p className="text-muted">{a.tag}, {a.minutes} minute read</p><Words as="h1" text={a.title} className="h1 mt-3" /><p className="mx-auto mt-5 max-w-xl text-xl text-muted">{a.intro}</p></header>
      <div className="wrap relative overflow-hidden mt-12 aspect-[4/5] rounded-[32px] md:aspect-[2/1]"><Image src={a.photo} alt="" fill loading="eager" sizes="95vw" className="slide-photo object-cover" /></div>
      <div className="wrap mt-16 grid max-w-2xl gap-12">{a.body.map(([h, p]) => <Reveal key={h}><h2 className="text-3xl">{h}</h2><p className="mt-3 text-lg leading-relaxed text-muted">{p}</p></Reveal>)}</div>
      <Rail className="pt-24" title="In this story" products={pick(...a.shop)} />
      <Reveal className="wrap pt-20"><Link href={`/journal/${next.slug}`} className="group grid items-center gap-6 rounded-[32px] bg-sun p-6 text-on-sun md:grid-cols-[1fr_16rem] md:p-10"><span><span className="block">Read next</span><span className="h2 display block group-hover:underline">{next.title}</span></span><span className="relative block aspect-[4/3] overflow-hidden rounded-[20px]"><Image src={next.photo} alt="" fill sizes="256px" className="object-cover transition-transform duration-700 group-hover:scale-110" /></span></Link></Reveal>
    </article>
  );
}
