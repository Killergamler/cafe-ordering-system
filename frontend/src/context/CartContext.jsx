import React, { createContext, useContext, useState, useMemo } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart]   = useState([]);
  const [open, setOpen]   = useState(false);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(p => p._id === item._id);
      if (existing) {
        return prev.map(p =>
          p._id === item._id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setOpen(true);
  };

  const setQty = (id, qty) => {
    setCart(prev =>
      prev
        .map(p => p._id === id ? { ...p, qty: Math.max(1, qty) } : p)
        .filter(p => p.qty > 0)
    );
  };

  const clear = () => setCart([]);

  const total = useMemo(
    () => cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    [cart]
  );

  const count = useMemo(
    () => cart.reduce((sum, i) => sum + i.qty, 0),
    [cart]
  );

  const value = {
    cart,
    addToCart,
    setQty,
    clear,
    total,
    count,
    open,
    setOpen
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}