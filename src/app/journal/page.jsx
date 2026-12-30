import Image from "next/image";
import Link from "@/components/ui/Link";
import PageHead from "@/components/ui/PageHead";
import { Reveal } from "@/components/ui/Motion";
import { journal } from "@/data/content";

export const metadata = { title: "Journal" };

export default function Page() {
  return (
    <>
      <PageHead title="Notes from the shade" text="Short, useful reads about packing, caring for things and long days outside." />
      <ul className="wrap grid gap-x-8 gap-y-14 pt-10 md:grid-cols-12">
        {journal.map((a, i) => (
          <Reveal as="li" key={a.slug} className={["md:col-span-7", "md:col-span-5 md:mt-28", "md:col-span-5", "md:col-span-7 md:-mt-8"][i]}>
            <Link href={`/journal/${a.slug}`} className="group block"><span className="relative block aspect-[5/4] overflow-hidden rounded-[28px]"><Image src={a.photo} alt="" fill sizes="(max-width: 768px) 95vw, 55vw" loading={i ? "lazy" : "eager"} className="object-cover transition-transform duration-1000 group-hover:scale-105" /></span><span className="mt-4 block text-muted">{a.tag}, {a.minutes} minute read</span><span className="h2 display mt-1 block !text-3xl group-hover:underline md:!text-4xl">{a.title}</span><span className="mt-2 block max-w-md text-lg text-muted">{a.intro}</span></Link>
          </Reveal>
        ))}
      </ul>
    </>
  );
}
