"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]); // Track your order history receipts
  const [toast, setToast] = useState(null);

  // 1. Initial Load: Retrieve active cart and order receipts from localStorage safely after hydration
  useEffect(() => {
    const storedCart = localStorage.getItem("suncart_payload");
    if (storedCart) {
      try {
        setCart(JSON.parse(storedCart));
      } catch (e) {
        console.error("Failed parsing cart data", e);
      }
    }

    const storedOrders = localStorage.getItem("suncart_orders_history");
    if (storedOrders) {
      try {
        setOrders(JSON.parse(storedOrders));
      } catch (e) {
        console.error("Failed parsing order history data", e);
      }
    }
  }, []);

  // Helper template to trigger our sleek design toasts
  const triggerToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // 2. Add Item Action
  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      let updatedCart;

      if (existingItem) {
        updatedCart = prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      } else {
        updatedCart = [...prevCart, { ...product, quantity }];
      }

      localStorage.setItem("suncart_payload", JSON.stringify(updatedCart));
      return updatedCart;
    });

    triggerToast(`🔥 ${product.name} added to cart!`);
  };

  // 3. Remove Item Action
  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.filter((item) => item.id !== productId);
      localStorage.setItem("suncart_payload", JSON.stringify(updatedCart));
      return updatedCart;
    });
    triggerToast("🗑️ Item removed from cart");
  };

  // 4. Checkout Order Placement Action (UPDATED: Builds and saves a receipt)
  const placeOrder = () => {
    if (cart.length === 0) {
      triggerToast("⚠️ Your cart is empty!");
      return;
    }

    // Capture the current date and time formatting
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    const formattedTime = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    // Create the brand new order receipt structure
    const newReceipt = {
      orderId: `SUN-${Math.floor(100000 + Math.random() * 900000)}`, // Unique order reference
      date: formattedDate,
      time: formattedTime,
      items: [...cart], // Snapshot of current cart items
      billingTotal: cartTotal,
    };

    // Update order state history and commit to localStorage
    setOrders((prevOrders) => {
      const updatedOrders = [newReceipt, ...prevOrders]; // Put latest order at the top
      localStorage.setItem(
        "suncart_orders_history",
        JSON.stringify(updatedOrders),
      );
      return updatedOrders;
    });

    // Clear active cart data entirely
    setCart([]);
    localStorage.removeItem("suncart_payload");

    triggerToast(
      "📦 Order placed successfully! Your summer style is on its way.",
    );
  };

  // 5. Derived Math Calculations
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart
    .reduce((total, item) => total + parseFloat(item.price) * item.quantity, 0)
    .toFixed(2);

  return (
    <CartContext.Provider
      value={{
        cart,
        orders, // Exposing order list globally to access from your profile page
        addToCart,
        removeFromCart,
        placeOrder,
        cartCount,
        cartTotal,
      }}
    >
      {children}

      {/* GLOBAL HUD TOAST NOTIFICATION RENDERER */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-neutral-900/95 border border-sun-gold/30 text-white text-xs font-sans tracking-wider uppercase px-5 py-3.5 rounded-xl shadow-[0_0_30px_rgba(245,158,11,0.15)] backdrop-blur-md animate-bounce">
          {toast}
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
