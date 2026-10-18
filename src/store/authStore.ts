import { create } from "zustand";
import { userSchema } from "@/lib/validation";
import type { User } from "@/types/user";

type AuthState = {
  user: User | null;
  setUser: (user: User) => void;
  clearSession: () => void;
};

// Call setUser with the response from your auth service; never store passwords here.
export const useAuthStore = create<AuthState>()((set) => ({
  user: null,
  setUser: (user) => set({ user: userSchema.parse(user) }),
  clearSession: () => set({ user: null }),
}));
