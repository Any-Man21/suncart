import { FiX, FiTrash2, FiShoppingBag } from "react-icons/fi";

export default function CartDrawer({ isOpen, onClose }) {
  // Temporary boolean to simulate empty cart.
  // Change to false if you want to test the item list styling.
  const isEmpty = true;

  return (
    <div
      className={`fixed inset-0 z-50 overflow-hidden transition-all duration-300 ${isOpen ? "visible" : "invisible"}`}
    >
      {/* Dark Overlay Background */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />

      {/* Sliding Drawer Container */}
      <div
        className={`absolute right-0 top-0 h-full w-full max-w-md bg-sun-black border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl transition-transform duration-300 transform ${isOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div>
          <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-4">
            <h2 className="text-xl font-bold tracking-wide">
              Your Shopping Cart
            </h2>
            <button
              onClick={onClose}
              className="text-2xl text-gray-400 hover:text-white transition"
            >
              <FiX />
            </button>
          </div>

          {/* Conditional Content: Empty State vs Items */}
          {isEmpty ? (
            <div className="flex flex-col items-center justify-center text-center p-12 text-gray-500">
              <FiShoppingBag className="text-6xl mb-4 opacity-20" />
              <p className="font-medium text-lg">Your cart is empty</p>
              <p className="text-sm mt-1">
                Looks like you haven't added anything yet.
              </p>
              <button
                onClick={onClose}
                className="mt-6 text-sun-gold font-bold hover:underline transition"
              >
                Start shopping
              </button>
            </div>
          ) : (
            <div className="space-y-4 overflow-y-auto max-h-[60vh] pr-2">
              {/* Dummy Item Example */}
              <div className="flex gap-4 p-3 bg-neutral/10 rounded-xl border border-white/5">
                <div className="w-16 h-16 bg-neutral rounded-lg flex-shrink-0"></div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">
                    Polarized Aviator Sunglasses
                  </h4>
                  <p className="text-xs text-sun-gold mt-1">$49.99</p>
                </div>
                <button className="text-gray-500 hover:text-red-500 transition text-lg self-center">
                  <FiTrash2 />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions (Only shown if items exist) */}
        {!isEmpty && (
          <div className="border-t border-white/10 pt-4 space-y-4">
            <div className="flex justify-between font-medium">
              <span className="text-gray-400">Subtotal:</span>
              <span className="text-sun-gold text-lg font-bold">$49.99</span>
            </div>
            <button className="w-full bg-sun-gold text-black font-bold py-3 rounded-xl hover:bg-yellow-600 transition tracking-wide">
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
