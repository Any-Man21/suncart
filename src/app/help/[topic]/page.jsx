import Link from "@/components/ui/Link";
import { notFound } from "next/navigation";
import { SizeTables } from "@/components/layout/Panels";
import PageHead from "@/components/ui/PageHead";
import { Reveal } from "@/components/ui/Motion";

const topics = {
  delivery: { title: "Delivery", intro: "Three ways to get your order.", body: [["Standard, 3 to 5 days", "$7, or free once your bag reaches $100 after discounts."], ["Express, next working day", "$16. Order before 2 pm and it leaves the same day."], ["Collect in store", "Free. We'll have it ready within two hours of ordering."], ["Following your order", "Use the order number from your confirmation page on the Track order page."]] },
  returns: { title: "Returns", intro: "You have 60 days to change your mind.", body: [["What you can send back", "Anything unused with its tags. For hygiene, opened sun care can only come back if it's faulty."], ["How it works", "Open the order in your account, pack the item and drop it off. Refunds go to the original payment method."], ["Exchanges", "Order the new size right away and return the first one. That way your size doesn't sell out."], ["Made in the studio", "Custom sunglasses can be returned within 60 days unless they carry initials."]] },
  sizes: { title: "Size guide", intro: "Measure over light clothing. Between two sizes, take the larger one.", table: true },
  privacy: { title: "Privacy", intro: "The short version: this demo keeps everything in your browser.", body: [["What is stored", "Your bag, wishlist, orders, addresses, reviews and demo account are saved in this browser's local storage."], ["What is never stored", "Passwords and full card numbers. We keep only the last four digits so the receipt looks right."], ["What leaves your device", "Nothing you type is sent to us. Product photos load from Unsplash, which receives a normal image request."], ["How to delete it", "Clear the site data for this page in your browser settings and it's all gone."]] },
};
const names = Object.entries(topics).map(([id, t]) => [id, t.title]);

export const generateStaticParams = () => names.map(([topic]) => ({ topic }));
export const generateMetadata = async ({ params }) => ({ title: topics[(await params).topic]?.title });

export default async function Page({ params }) {
  const { topic } = await params;
  if (!Object.hasOwn(topics, topic)) notFound();
  const t = topics[topic];
  return (
    <>
      <PageHead title={t.title} text={t.intro} />
      <div className="wrap grid gap-10 pt-10 lg:grid-cols-[14rem_1fr]">
        <nav aria-label="Help topics" className="flex flex-wrap gap-2 self-start lg:flex-col lg:items-start">{names.map(([id, name]) => <Link key={id} className="chip" href={`/help/${id}`} aria-current={id === topic ? "page" : undefined}>{name}</Link>)}<Link className="chip" href="/faq">Questions</Link></nav>
        {t.table ? <Reveal className="panel p-5 md:p-8"><SizeTables /></Reveal> : <div className="grid max-w-2xl gap-10">{t.body.map(([h, p], i) => <Reveal key={h} delay={i * 0.06}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-lg text-muted">{p}</p></Reveal>)}</div>}
      </div>
    </>
  );
}
