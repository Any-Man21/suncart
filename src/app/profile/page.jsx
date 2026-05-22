"use client";
import { useCart } from "@/context/CartContext";
import { useSpring, animated } from "@react-spring/web"; // Step 3.1

export default function ProfilePage() {
  const { orders } = useCart();

  // Step 3.2: Physics configuration for profile card mount
  const cardSpring = useSpring({
    from: { opacity: 0, transform: "translateY(-30px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: { mass: 1, tension: 210, friction: 20 },
  });

  return (
    <div className="bg-black py-12 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white">My Profile</h1>
          <p className="text-neutral-500 mt-2">
            Manage your account details and view your order history.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* User Card Container */}
          <div className="md:col-span-1">
            {/* Step 3.3: Animated component wrapper */}
            <animated.div
              style={cardSpring}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 bg-amber-600 rounded-full mb-6 flex items-center justify-center text-black font-bold text-3xl">
                JD
              </div>
              <h2 className="text-xl font-bold text-white">John Doe</h2>
              <p className="text-neutral-400 text-sm mb-6">john@example.com</p>
              <button className="w-full border border-neutral-700 py-2 rounded-lg text-sm text-neutral-300 hover:bg-neutral-800 transition">
                Edit Profile
              </button>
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
                <div className="text-center py-6 border border-white/5 rounded-xl bg-white/[0.01]">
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

            {/* Rest of unchanged menus */}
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

            <button className="w-full mt-4 text-red-500 text-sm font-bold py-3 hover:text-red-400 transition">
              Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
