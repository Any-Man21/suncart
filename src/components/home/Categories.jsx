import Image from "next/image";
import Link from "@/components/ui/Link";
import { categories } from "@/data/products";
import { Reveal, Words } from "@/components/ui/Motion";

export default function Categories({ title = "Pick your patch of beach" }) {
  return (
    <section className="wrap pt-16">
      {title && <Words text={title} className="h2 mb-7" />}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {categories.map((c, i) => (
          <Reveal key={c.id} delay={(i % 4) * 0.08}><Link href={`/products?category=${c.id}`} className="group relative block aspect-[5/6] overflow-hidden rounded-[22px] text-white md:aspect-square">
            <Image src={c.photo} alt="" fill sizes="(max-width: 768px) 46vw, 290px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
            <span className="shade absolute inset-x-0 bottom-0 h-2/3" />
            <span className="absolute inset-x-4 bottom-4"><span className="display block text-xl md:text-2xl">{c.name}</span><span className="text-sm">{c.count} styles</span></span>
          </Link></Reveal>
        ))}
      </div>
    </section>
  );
}
