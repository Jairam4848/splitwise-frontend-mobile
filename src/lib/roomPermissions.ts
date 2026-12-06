import { useAuthStore } from "@/store/authStore";
import type { Room } from "@/types/room";

// Local preview has no signed-in identity. Production must enforce roles server-side.
export function requireRoomMaintainer(room: Room) {
  const user = useAuthStore.getState().user;
  if (user && user.id !== (room.maintainerId ?? room.members[0]?.id))
    throw new Error(
      "Only the room maintainer can change monthly planning or hand over the room",
    );
}
