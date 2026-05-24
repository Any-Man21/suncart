"use client";
import { useCart } from "@/context/CartContext";
import { useSpring, animated } from "@react-spring/web";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";
import { FiUser } from "react-icons/fi";
import Link from "next/link"; // Imported for routing

export default function ProfilePage() {
  const { orders } = useCart();
  const { data: session } = authClient.useSession();
  const user = session?.user;

  // Helper logic to parse user name into short initials if image string isn't present
  const getUserInitials = () => {
    if (!user?.name) return "U";
    const nameParts = user.name.split(" ");
    if (nameParts.length > 1) {
      return `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase();
    }
    return user.name.slice(0, 2).toUpperCase();
  };

  const handleSignOut = async () => {
    await authClient.signOut({
      callbackURL: "/login",
    });
  };

  // Physics configuration for profile card mount
  const cardSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-30px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { mass: 1, tension: 210, friction: 20 },
  });

  return (
    <div className="bg-black py-12 px-6 md:px-12 min-h-screen selection:bg-amber-500/30">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight">
            My Profile
          </h1>
          <p className="text-neutral-500 mt-2 text-sm">
            Manage your account details and view your order history.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* User Card Container */}
          <div className="md:col-span-1">
            <animated.div
              style={cardSpring}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 flex flex-col items-center text-center sticky top-24"
            >
              {/* Dynamic Profile Picture Element */}
              <div className="w-24 h-24 bg-neutral-800 rounded-full mb-6 border border-neutral-700 flex items-center justify-center hover:border-amber-500 transition-colors overflow-hidden relative group">
                {user?.image ? (
                  <Image
                    src={user.image}
                    alt={user.name || "Profile Picture"}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="96px"
                    priority
                  />
                ) : (
                  <span className="text-amber-500 font-bold text-3xl tracking-wide font-sans">
                    {getUserInitials()}
                  </span>
                )}
              </div>

              {/* Dynamic Session Text Indicators */}
              <h2 className="text-xl font-bold text-white tracking-wide">
                {user?.name || "Loading parameters..."}
              </h2>
              <p className="text-neutral-400 text-xs mt-1 mb-6 font-mono break-all max-w-full">
                {user?.email || "offline@session.local"}
              </p>

              {/* Functional Edit Button Link wrapper */}
              <Link href="/profile/edit" className="w-full">
                <button className="w-full border border-neutral-800 bg-black/20 hover:bg-neutral-800/60 border-neutral-700/50 py-2.5 rounded-xl text-xs font-semibold text-neutral-300 transition-all tracking-wider uppercase">
                  Edit Profile
                </button>
              </Link>
            </animated.div>
          </div>

          {/* Actions & Dynamic Order History */}
          <div className="md:col-span-2 space-y-4">
            {/* 1. ORDER HISTORY CONTAINER */}
            <div className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl hover:border-amber-600 transition group">
              <h3 className="font-bold text-white group-hover:text-amber-500 transition">
                Order History
              </h3>
              <p className="text-neutral-500 text-sm mt-1 mb-4">
                View all your past purchases
              </p>

              {/* Dynamic Orders Rendering via Animate.css style wrapper */}
              {!orders || orders.length === 0 ? (
                <div className="text-center py-8 border border-white/5 rounded-xl bg-white/[0.01]">
                  <p className="text-neutral-500 text-xs tracking-wide">
                    You have not placed any orders yet.
                  </p>
                </div>
              ) : (
                <div className="space-y-4 mt-2">
                  {orders.map((order) => (
                    <div
                      key={order.orderId}
                      className="border border-neutral-800 rounded-xl bg-black/40 p-4 text-xs font-sans animate__animated animate__fadeInUp"
                    >
                      {/* Receipt Meta Details */}
                      <div className="flex justify-between items-start border-b border-neutral-800 pb-3">
                        <div>
                          <span className="text-amber-500 font-mono tracking-wider font-bold block uppercase">
                            {order.orderId}
                          </span>
                          <span className="text-neutral-500 block mt-0.5">
                            {order.date} — {order.time}
                          </span>
                        </div>
                        <div className="text-right">
                          <span className="text-neutral-500 block uppercase tracking-widest text-[10px]">
                            Total Paid
                          </span>
                          <span className="text-sm font-bold text-white">
                            ${order.billingTotal}
                          </span>
                        </div>
                      </div>

                      {/* Purchased Items Sublist */}
                      <div className="mt-3 divide-y divide-neutral-900/50">
                        {order.items.map((item) => (
                          <div
                            key={item.id}
                            className="flex justify-between items-center py-2"
                          >
                            <div className="flex items-center gap-2">
                              <span className="text-amber-500 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/10">
                                {item.quantity}x
                              </span>
                              <span className="text-neutral-300 font-medium">
                                {item.name}
                              </span>
                            </div>
                            <span className="text-neutral-400 font-mono">
                              $
                              {(parseFloat(item.price) * item.quantity).toFixed(
                                2,
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Supplemental Action Anchors */}
            {[
              {
                title: "Shipping Addresses",
                desc: "Manage your saved delivery locations",
              },
              { title: "Payment Methods", desc: "Update your cards" },
              { title: "Account Settings", desc: "Update your password" },
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-neutral-900 border border-neutral-800 p-6 rounded-2xl hover:border-amber-600 transition cursor-pointer group"
              >
                <h3 className="font-bold text-white group-hover:text-amber-500 transition">
                  {item.title}
                </h3>
                <p className="text-neutral-500 text-sm mt-1">{item.desc}</p>
              </div>
            ))}

            <button
              onClick={handleSignOut}
              className="w-full mt-4 text-red-500 text-xs font-bold py-3.5 hover:text-red-400 hover:bg-red-500/5 border border-dashed border-transparent hover:border-red-500/20 rounded-xl transition-all tracking-widest uppercase"
            >
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
