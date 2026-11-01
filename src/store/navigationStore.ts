import { create } from "zustand";
import type { DashboardNavigationActions } from "@/types/navigation";

type NavigationState = {
  dashboardActions: DashboardNavigationActions | null;
  setDashboardActions: (actions: DashboardNavigationActions | null) => void;
};

export const useNavigationStore = create<NavigationState>()((set) => ({
  dashboardActions: null,
  setDashboardActions: (dashboardActions) => set({ dashboardActions }),
}));
