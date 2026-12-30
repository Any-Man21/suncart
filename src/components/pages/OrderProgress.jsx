"use client";
import { PiCheck, PiHouseLine, PiPackage, PiStorefront, PiTruck, PiVan } from "react-icons/pi";
import { stageOf, stages } from "@/lib/shop";
import { useNow } from "@/lib/store";

const icons = [PiCheck, PiPackage, PiTruck, PiVan, PiHouseLine];

export function useStage(order) {
  return stageOf(order, useNow());
}

export default function OrderProgress({ order }) {
  const stage = useStage(order);
  if (stage < 0) return <p className="rounded-2xl bg-raise p-4 font-semibold">This order was cancelled. Nothing was charged.</p>;
  const pickup = order.method === "pickup";
  return (
    <div>
      <div className="relative mx-[10%] h-14">
        <div className="absolute inset-x-0 bottom-1 h-2 rounded-full bg-raise" /><div className="grow absolute inset-x-0 bottom-1 h-2 origin-left rounded-full bg-sun" style={{ transform: `scaleX(${stage / 4})` }} />
        <div className="absolute bottom-3 -ml-5 text-4xl" style={{ left: `${stage * 25}%` }} aria-hidden>{pickup ? <PiStorefront /> : <PiTruck />}</div>
      </div>
      <ol className="mt-4 grid grid-cols-5 text-center text-xs sm:text-sm">
        {stages.map((s, i) => {
          const Icon = icons[i];
          const label = pickup && i > 1 ? ["At the store", "Ready to collect", "Collected"][i - 2] : s;
          return <li key={s} aria-current={i === stage ? "step" : undefined} className={i <= stage ? "font-semibold" : "text-muted"}><span className={`mx-auto mb-2 grid h-10 w-10 place-items-center rounded-full text-lg transition-colors duration-500 ${i <= stage ? "bg-sun text-on-sun" : "bg-raise"}`}><Icon /></span>{label}</li>;
        })}
      </ol>
    </div>
  );
}
