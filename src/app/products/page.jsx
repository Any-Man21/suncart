"use client";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import { useTransition, animated } from "@react-spring/web";

export default function ProductsPage() {
  // Configure a cascading physics stagger effect for your imported data
  const transitions = useTransition(products || [], {
    keys: (item) => item.id,
    from: { opacity: 0, transform: "scale(0.92) translateY(40px)" },
    enter: { opacity: 1, transform: "scale(1) translateY(0px)" },
    leave: { opacity: 0, transform: "scale(0.92) translateY(40px)" },
    trail: 60, // Delays the entry of each card by 60ms for a wave effect
    config: { mass: 1, tension: 240, friction: 24 }, // Sharp, responsive spring snap
  });

  if (!products || products.length === 0) {
    return <div className="text-white p-20">Loading...</div>;
  }

  return (
    <div className="bg-black text-white p-10 min-h-screen">
      <h1 className="text-3xl font-bold mb-8">Our Collection</h1>

      {/* Grid Layout Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {transitions((style, item) => (
          /* Wrap your custom ProductCard component with an animated div node */
          <animated.div style={style}>
            <ProductCard product={item} />
          </animated.div>
        ))}
      </div>
    </div>
  );
}
