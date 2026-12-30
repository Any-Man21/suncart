import Link from "@/components/ui/Link";
import Sea from "@/components/three/Sea";
import { Words } from "@/components/ui/Motion";

export default function Hero() {
  return (
    <section className="relative h-[88svh] min-h-[34rem] overflow-hidden">
      <Sea />
      <div className="sink wrap pointer-events-none relative pt-28 md:pt-[17vh]">
        <Words as="h1" text="Follow the sun." className="max-w-2xl text-[clamp(2.8rem,7vw,5.8rem)] !leading-[0.94]" />
        <div className="enter [animation-delay:250ms] [animation-fill-mode:backwards]">
          <p className="mt-5 max-w-sm text-lg font-medium">Sunglasses, swimwear and beach gear for every hour of daylight.</p>
          <div className="pointer-events-auto mt-6 flex w-fit flex-wrap gap-3">
            <Link href="/products" className="btn btn-ink">Shop everything</Link>
            <Link href="/studio" className="btn btn-line">Design your shades</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
