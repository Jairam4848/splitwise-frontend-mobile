import { useRef, useState } from "react";
import { authApi, roomsApi } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useExpenseStore } from "@/store/expenseStore";
import { useRoomStore } from "@/store/roomStore";
import { useToastStore } from "@/store/toastStore";

export function useAuthentication() {
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  async function authenticate(input: {
    email: string;
    password: string;
    name?: string;
  }) {
    if (busy.current) return false;
    busy.current = true;
    setPending(true);
    try {
      const session =
        input.name === undefined
          ? await authApi.login(input)
          : await authApi.signup({ ...input, name: input.name });
      const rooms = await roomsApi.list(session.token);
      useExpenseStore.getState().reset();
      useDashboardStore.getState().reset();
      useRoomStore.setState({ rooms });
      useAuthStore.getState().setSession(session.user, session.token);
      if (rooms[0]) useDashboardStore.getState().selectRoom(rooms[0].id);
      return true;
    } catch (error) {
      useToastStore
        .getState()
        .show(
          error instanceof Error ? error.message : "Unable to sign in",
          "error",
        );
      return false;
    } finally {
      busy.current = false;
      setPending(false);
    }
  }
  return { authenticate, pending };
}
