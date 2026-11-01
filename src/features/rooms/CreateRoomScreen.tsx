import { useState } from "react";
import { router } from "expo-router";
import { Text } from "react-native";
import { Button } from "@/components/Button";
import { Choice } from "@/components/Choice";
import { Input } from "@/components/Input";
import { Screen } from "@/components/Screen";
import { CURRENCIES, DEFAULT_CURRENCY } from "@/constants/config";
import { createId } from "@/lib/id";
import { validationMessage } from "@/lib/validation";
import { useAuthStore } from "@/store/authStore";
import { useRoomStore } from "@/store/roomStore";
import { useDashboardStore } from "@/store/dashboardStore";
import type { Currency } from "@/types/room";

export function CreateRoomScreen() {
  const user = useAuthStore((state) => state.user);
  const createRoom = useRoomStore((state) => state.createRoom);
  const [name, setName] = useState("");
  const [ownerName, setOwnerName] = useState(user?.name ?? "");
  const [currency, setCurrency] = useState<Currency>(DEFAULT_CURRENCY);
  const [error, setError] = useState("");

  function submit() {
    try {
      const room = createRoom(
        { name, currency },
        { id: user?.id ?? createId("member"), name: ownerName },
      );
      useDashboardStore.getState().selectRoom(room.id);
      router.replace({
        pathname: "/rooms/[roomId]",
        params: { roomId: room.id },
      });
    } catch (cause) {
      setError(validationMessage(cause));
    }
  }

  return (
    <Screen title="Create a room">
      <Input
        label="Room name"
        value={name}
        onChangeText={setName}
        placeholder="Weekend trip"
      />
      <Input label="Your name" value={ownerName} onChangeText={setOwnerName} />
      <Choice
        label="Currency"
        value={currency}
        options={CURRENCIES.map((value) => ({ value, label: value }))}
        onChange={(value) => setCurrency(value as Currency)}
      />
      {error ? <Text accessibilityRole="alert">{error}</Text> : null}
      <Button title="Create room" onPress={submit} />
    </Screen>
  );
}
