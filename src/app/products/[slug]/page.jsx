import { notFound } from "next/navigation";
import ProductView from "@/components/shop/ProductView";
import { getBySlug, products } from "@/data/products";
import { photoUrl } from "@/lib/photo";

export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const p = getBySlug((await params).slug);
  if (!p) return {};
  return { title: p.name, description: p.blurb, openGraph: { title: p.name, description: p.blurb, images: [photoUrl(p.photo, { width: 1200, height: 630 })] } };
}

export default async function ProductPage({ params }) {
  const product = getBySlug((await params).slug);
  if (!product) notFound();
  return <ProductView product={product} />;
}
