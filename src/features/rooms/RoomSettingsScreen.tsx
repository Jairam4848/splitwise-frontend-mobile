import { useState } from "react";
import { Text } from "react-native";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Screen } from "@/components/Screen";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { validationMessage } from "@/lib/validation";
import { useRoomStore } from "@/store/roomStore";
import type { Room } from "@/types/room";

export function RoomSettingsScreen() {
  const room = useRoom();
  return room ? <SettingsForm key={room.id} room={room} /> : <RoomNotFound />;
}

function SettingsForm({ room }: { room: Room }) {
  const renameRoom = useRoomStore((state) => state.renameRoom);
  const [name, setName] = useState(room.name);
  const [message, setMessage] = useState("");
  return (
    <Screen title="Room settings">
      <Input label="Room name" value={name} onChangeText={setName} />
      <Text>Currency: {room.currency}</Text>
      <Button
        title="Save changes"
        onPress={() => {
          try {
            renameRoom(room.id, name);
            setMessage("Room updated");
          } catch (cause) {
            setMessage(validationMessage(cause));
          }
        }}
      />
      {message ? <Text accessibilityLiveRegion="polite">{message}</Text> : null}
    </Screen>
  );
}
