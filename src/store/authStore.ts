import { create } from "zustand";
import { userSchema } from "@/lib/validation";
import type { User } from "@/types/user";

type AuthState = {
  user: User | null;
  token: string | null;
  setSession: (user: User, token: string) => void;
  setUser: (user: User) => void;
  clearSession: () => void;
};

// Session tokens stay in memory. Passwords are never stored in this store.
export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  token: null,
  setSession: (user, token) => set({ user: userSchema.parse(user), token }),
  setUser: (user) => set({ user: userSchema.parse(user) }),
  clearSession: () => set({ user: null, token: null }),
}));
