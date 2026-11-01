import { router, useGlobalSearchParams, usePathname } from "expo-router";
import { activeBottomTab } from "@/lib/navigation";
import { useDashboardStore } from "@/store/dashboardStore";
import { useRoomStore } from "@/store/roomStore";
import { useToastStore } from "@/store/toastStore";
import { useNavigationStore } from "@/store/navigationStore";
import { BottomNavigation } from "./BottomNavigation";

export function AppNavigation() {
  const pathname = usePathname();
  const params = useGlobalSearchParams<{ roomId?: string | string[] }>();
  const rooms = useRoomStore((state) => state.rooms);
  const selectedRoomId = useDashboardStore((state) => state.selectedRoomId);
  const dashboardActions = useNavigationStore(
    (state) => state.dashboardActions,
  );
  if (pathname === "/" || pathname.startsWith("/auth/")) return null;

  function openRoomSection(section: "expenses" | "settlement") {
    const routeRoomId = Array.isArray(params.roomId)
      ? params.roomId[0]
      : params.roomId;
    const room = routeRoomId
      ? rooms.find((item) => item.id === routeRoomId)
      : (rooms.find((item) => item.id === selectedRoomId) ?? rooms[0]);
    if (!room) {
      useToastStore
        .getState()
        .show(
          "Choose or create a room to view expenses and settlements.",
          "error",
        );
      return;
    }
    useDashboardStore.getState().selectRoom(room.id);
    router.navigate({
      pathname: `/rooms/[roomId]/${section}`,
      params: { roomId: room.id },
    });
  }

  return (
    <BottomNavigation
      activeTab={activeBottomTab(pathname)}
      onHome={() =>
        pathname === "/dashboard" && dashboardActions
          ? dashboardActions.onHome()
          : router.navigate("/dashboard")
      }
      onExpenses={() => openRoomSection("expenses")}
      onSettle={() =>
        pathname === "/dashboard" && dashboardActions && rooms.length > 0
          ? dashboardActions.onSettle()
          : openRoomSection("settlement")
      }
    />
  );
}
