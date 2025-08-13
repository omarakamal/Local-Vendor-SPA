import { create } from "zustand";
export const useCart = create((set) => ({
  items: [],
  add: (product, qty=1) => set((s)=>({ items:[...s.items, {product, qty}] })),
  clear: () => set({items:[]}),
}));
