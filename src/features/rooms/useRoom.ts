import { useLocalSearchParams } from "expo-router";
import { useRoomStore } from "@/store/roomStore";

export function useRoom() {
  const { roomId } = useLocalSearchParams<{ roomId: string }>();
  return useRoomStore((state) =>
    state.rooms.find((room) => room.id === roomId),
  );
}
