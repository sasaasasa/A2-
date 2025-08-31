import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [entries, setEntries] = useState([]); // [{item, qty}]

  const add = (item, qty = 1) => {
    setEntries(prev => {
      const found = prev.find(e => e.item.id === item.id);
      if (found) {
        return prev.map(e => e.item.id === item.id ? { ...e, qty: e.qty + qty } : e);
      }
      return [...prev, { item, qty }];
    });
  };

  const setQty = (id, qty) => {
    setEntries(prev => prev
      .map(e => e.item.id === id ? { ...e, qty: Math.max(1, qty) } : e));
  };

  const remove = (id) => setEntries(prev => prev.filter(e => e.item.id !== id));
  const clear = () => setEntries([]);

  const count = useMemo(() => entries.reduce((s, e) => s + e.qty, 0), [entries]);
  const subtotal = useMemo(() => entries.reduce((s, e) => s + e.item.price * e.qty, 0), [entries]);
  const tax = useMemo(() => Math.round(subtotal * 0.05), [subtotal]);
  const total = useMemo(() => subtotal + tax, [subtotal, tax]);

  const value = { entries, add, setQty, remove, clear, count, subtotal, tax, total };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export const useCart = () => useContext(CartContext);
