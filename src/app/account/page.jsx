import { Suspense } from "react";
import Account from "@/components/pages/Account";
import Loading from "@/app/loading";

export const metadata = { title: "Your account" };

export default function Page() {
  return <Suspense fallback={<Loading />}><Account /></Suspense>;
}
