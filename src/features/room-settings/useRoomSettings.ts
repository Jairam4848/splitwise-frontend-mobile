import { useState } from "react";
import { nameSchema, validationMessage } from "@/lib/validation";
import { useRoomStore } from "@/store/roomStore";
import { useToastStore } from "@/store/toastStore";
import type { Room } from "@/types/room";

export function useRoomSettings(room: Room) {
  const [name, setName] = useState(room.name);
  const [error, setError] = useState<string>();
  const changed = name.trim() !== room.name;

  function changeName(value: string) {
    setName(value);
    if (error) {
      const result = nameSchema.safeParse(value);
      setError(result.success ? undefined : result.error.issues[0]?.message);
    }
  }

  function save() {
    const result = nameSchema.safeParse(name);
    if (!result.success) {
      setError(result.error.issues[0]?.message);
      return false;
    }
    try {
      useRoomStore.getState().renameRoom(room.id, result.data);
      setName(result.data);
      setError(undefined);
      useToastStore.getState().show("Room details updated");
      return true;
    } catch (cause) {
      setError(validationMessage(cause));
      return false;
    }
  }

  return { name, error, changed, changeName, save };
}
