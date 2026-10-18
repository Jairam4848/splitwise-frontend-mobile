import { useState } from "react";
import { Text } from "react-native";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { MemberCard } from "@/components/MemberCard";
import { Screen } from "@/components/Screen";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { createId } from "@/lib/id";
import { validationMessage } from "@/lib/validation";
import { useRoomStore } from "@/store/roomStore";

export function MembersScreen() {
  const room = useRoom();
  const addMember = useRoomStore((state) => state.addMember);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  if (!room) return <RoomNotFound />;
  return (
    <Screen title="Members">
      {room.members.map((member) => (
        <MemberCard key={member.id} member={member} />
      ))}
      <Input label="New member name" value={name} onChangeText={setName} />
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
      <Button
        title="Add member"
        onPress={() => {
          try {
            addMember(room.id, { id: createId("member"), name });
            setName("");
            setError("");
          } catch (cause) {
            setError(validationMessage(cause));
          }
        }}
      />
    </Screen>
  );
}
