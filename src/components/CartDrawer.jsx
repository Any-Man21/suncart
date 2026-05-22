"use client";
import { useCart } from "@/context/CartContext";
import { FiX, FiTrash2, FiShoppingBag } from "react-icons/fi";
import Image from "next/image";

export default function CartDrawer({ isOpen, onClose }) {
  const { cart, removeFromCart, placeOrder, cartTotal } = useCart();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-neutral-950 border-l border-white/5 text-white flex flex-col justify-between shadow-2xl">
          <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-serif text-lg tracking-widest uppercase text-white font-medium">
              Your Cart
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white text-xl p-1 transition"
            >
              <FiX />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {cart.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-3 opacity-40">
                <FiShoppingBag className="text-4xl text-sun-gold" />
                <p className="text-xs tracking-wider uppercase font-sans">
                  Your shopping bag is empty.
                </p>
              </div>
            ) : (
              cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 bg-white/[0.01] border border-white/5 p-3 rounded-xl"
                >
                  <div className="relative w-16 h-16 bg-neutral-900 rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h4 className="text-white text-xs font-semibold tracking-wide truncate">
                      {item.name}
                    </h4>
                    <p className="text-sun-gold text-xs font-bold mt-1">
                      ${item.price}{" "}
                      <span className="text-gray-500 font-normal">
                        x {item.quantity}
                      </span>
                    </p>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2.5 text-gray-500 hover:text-red-400 transition hover:bg-white/[0.02] rounded-lg"
                    title="Remove item"
                  >
                    <FiTrash2 className="text-sm" />
                  </button>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t border-white/5 bg-white/[0.01] space-y-4">
              <div className="flex items-center justify-between text-sm tracking-wide">
                <span className="text-gray-400">Total Balance Due</span>
                <span className="text-xl font-bold font-sans text-sun-gold">
                  ${cartTotal}
                </span>
              </div>

              <button
                onClick={() => {
                  placeOrder();
                  onClose();
                }}
                className="w-full py-4 bg-yellow-600 hover:bg-yellow-500
                hover:text-sun-black hover:cursor-pointer font-bold tracking-widest text-xs uppercase rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(218,165,32,0.15)]"
              >
                Proceed to Order
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
