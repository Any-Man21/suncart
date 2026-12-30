import { Suspense } from "react";
import Track from "@/components/pages/Track";
import Loading from "@/app/loading";

export const metadata = { title: "Track an order" };

export default function Page() {
  return <Suspense fallback={<Loading />}><Track /></Suspense>;
}
