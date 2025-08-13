import { create } from "zustand";
import { setAuth } from "../services/api";

export const useAuth = create((set) => ({
  access: localStorage.getItem("access") || null,
  setToken: (t) => { 
    if (t) { localStorage.setItem("access", t); setAuth(t); }
    else { localStorage.removeItem("access"); setAuth(); }
    set({ access: t });
  },
}));
