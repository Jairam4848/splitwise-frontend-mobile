import { useEffect, useState } from "react";
import { useStore } from "zustand";
import { createAuthFormStore } from "@/store/authFormStore";
import type { AuthFormMode } from "@/types/auth";

export function useAuthForm(mode: AuthFormMode) {
  const [store] = useState(() => createAuthFormStore(mode));
  useEffect(() => () => store.getState().reset(), [store]);
  return useStore(store);
}
