import { Suspense } from "react";
import Loading from "../loading";
import ShopView from "@/components/shop/ShopView";

export const metadata = { title: "Shop everything" };

export default function ProductsPage() {
  return <Suspense fallback={<Loading />}><ShopView /></Suspense>;
}
