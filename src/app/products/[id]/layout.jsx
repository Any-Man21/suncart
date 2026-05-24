import { products } from "@/data/products";

// Dynamic metadata generator function natively supported by Next.js
export async function generateMetadata({ params: paramsPromise }) {
  // Await the params object matching the Next.js asynchronous layout routing
  const params = await paramsPromise;

  // Find the matching product parameters from your local data inventory
  const currentProduct = products.find(
    (item) => String(item.id) === String(params.id),
  );

  // Fallback defaults if the client has inputted an invalid route argument string
  const title = currentProduct
    ? `${currentProduct.name} | SUNCART`
    : "Exclusive Item | SUNCART";
  const description = currentProduct
    ? currentProduct.description
    : "Discover premium curated catalog pieces here at SUNCART.";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article", // Optimized semantic data node profile for product specific pages
    },
  };
}

export default function ProductDetailLayout({ children }) {
  return <>{children}</>;
}
