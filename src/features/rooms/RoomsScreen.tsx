import { Link } from "expo-router";
import { Text } from "react-native";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Screen } from "@/components/Screen";
import { useRoomStore } from "@/store/roomStore";

export function RoomsScreen() {
  const rooms = useRoomStore((state) => state.rooms);
  return (
    <Screen title="Your rooms">
      <Link href="/dashboard">← Room dashboard</Link>
      <Text>
        Local preview: changes are kept in memory and reset when the app
        restarts.
      </Text>
      <Link href="/rooms/create">+ Create a room</Link>
      <Link href="/profile">Your profile</Link>
      {rooms.length === 0 ? (
        <EmptyState
          title="No rooms yet"
          description="Create a room to start tracking shared expenses."
        />
      ) : (
        rooms.map((room) => (
          <Card key={room.id}>
            <Link
              href={{
                pathname: "/rooms/[roomId]",
                params: { roomId: room.id },
              }}
            >
              {room.name}
            </Link>
            <Text>
              {room.members.length} members · {room.currency}
            </Text>
          </Card>
        ))
      )}
    </Screen>
  );
}
