import { Suspense } from "react";
import Success from "@/components/pages/Success";
import Loading from "@/app/loading";

export const metadata = { title: "Order placed" };

export default function Page() {
  return <Suspense fallback={<Loading />}><Success /></Suspense>;
}
