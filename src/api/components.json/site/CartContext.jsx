import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { products } from "@/data/products";

const CartContext = createContext(null);
const STORAGE_KEY = "greennook-cart-v1";

export function CartProvider({ children }) {
  const [raw, setRaw] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setRaw(JSON.parse(saved));
    } catch {
      /* ignore unreadable cart */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(raw));
  }, [raw, ready]);

  const items = useMemo(
    () =>
      raw
        .map((line) => ({ ...line, product: products.find((p) => p.id === line.id) }))
        .filter((line) => line.product),
    [raw]
  );

  const addItem = (id, qty = 1) => {
    setRaw((prev) => {
      const found = prev.find((line) => line.id === id);
      if (found) {
        return prev.map((line) => (line.id === id ? { ...line, qty: Math.min(10, line.qty + qty) } : line));
      }
      return [...prev, { id, qty: Math.min(10, qty) }];
    });
  };

  const setQty = (id, qty) => {
    if (qty < 1) {
      setRaw((prev) => prev.filter((line) => line.id !== id));
      return;
    }
    setRaw((prev) => prev.map((line) => (line.id === id ? { ...line, qty: Math.min(10, qty) } : line)));
  };

  const removeItem = (id) => setRaw((prev) => prev.filter((line) => line.id !== id));
  const clear = () => setRaw([]);

  const count = items.reduce((sum, line) => sum + line.qty, 0);
  const subtotal = items.reduce((sum, line) => sum + line.product.price * line.qty, 0);

  return (
    <CartContext.Provider value={{ items, count, subtotal, addItem, setQty, removeItem, clear, ready }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}