import { create } from "zustand";

type ToastState = {
  toast: { id: number; message: string; variant: "success" | "error" } | null;
  show: (message: string, variant?: "success" | "error") => void;
  dismiss: (id: number) => void;
};

let nextId = 0;
export const useToastStore = create<ToastState>()((set) => ({
  toast: null,
  show: (message, variant = "success") =>
    set({ toast: { id: ++nextId, message, variant } }),
  dismiss: (id) =>
    set((state) => (state.toast?.id === id ? { toast: null } : state)),
}));
