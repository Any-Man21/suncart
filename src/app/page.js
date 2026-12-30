import Bestsellers from "@/components/home/Bestsellers";
import Carousel3D from "@/components/home/Carousel3D";
import Categories from "@/components/home/Categories";
import { JournalTeaser, Reviews, Service } from "@/components/home/Closing";
import DailyDeal from "@/components/home/DailyDeal";
import DayStory from "@/components/home/DayStory";
import Hero from "@/components/home/Hero";
import LookSection from "@/components/home/LookSection";
import PackMyBag from "@/components/home/PackMyBag";
import StudioTeaser from "@/components/home/StudioTeaser";
import Rail from "@/components/shop/Rail";
import { newest } from "@/data/products";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <div className="later"><Rail className="pt-20" title="Just washed ashore" products={newest.filter((p) => p.stock).slice(0, 8)} /></div>
      <div className="later"><StudioTeaser /></div>
      <div className="later"><Bestsellers /></div>
      <div className="later pt-20"><DayStory /></div>
      <div className="later"><LookSection /></div>
      <div className="later"><Carousel3D /></div>
      <div className="later"><DailyDeal /></div>
      <div className="later"><PackMyBag /></div>
      <div className="later"><Reviews /></div>
      <div className="later"><JournalTeaser /></div>
      <div className="later"><Service /></div>
    </>
  );
}
