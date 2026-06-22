// src/contexts/CartContext.jsx
import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    try {
      const stored = localStorage.getItem("cart");
      const parsed = stored ? JSON.parse(stored) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  /* ------------------ Persist cart ------------------ */
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  /* ------------------ ADD / INCREMENT ------------------ */
  const addToCart = (item) => {
    if (!item?.id) return; // hard guard

    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);

      if (existing) {
        return prev.map((p) =>
          p.id === item.id
            ? {
                ...p,
                name: item.name ?? p.name,
                description: item.description ?? p.description ?? "",
                image: item.image ?? p.image,
                qty: p.qty + 1,
              }
            : p,
        );
      }

      return [
        ...prev,
        {
          id: item.id,
          restaurantId: item.restaurantId, // ✅ ADDED
          name: item.name ?? "",
          description: item.description ?? "",
          price: Number(item.price) || 0,
          image: item.image ?? "",
          qty: 1,
        },
      ];
    });
  };

  /* ------------------ DECREMENT ------------------ */
  const removeFromCart = (id) => {
    if (!id) return;

    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty - 1 } : item))
        .filter((item) => item.qty > 0),
    );
  };

  /* ------------------ HARD DELETE (TRASH) ------------------ */
  const removeItemCompletely = (id) => {
    if (!id) return;
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  /* ------------------ CLEAR CART ------------------ */
  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        removeItemCompletely,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
