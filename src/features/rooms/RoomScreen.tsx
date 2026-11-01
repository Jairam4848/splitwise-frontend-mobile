import { Link } from "expo-router";
import { Text } from "react-native";
import { EmptyState } from "@/components/EmptyState";
import { Screen } from "@/components/Screen";
import { useRoom } from "@/features/rooms/useRoom";
import { useDashboardStore } from "@/store/dashboardStore";

const sections = [
  "expenses",
  "members",
  "payments",
  "reports",
  "settlement",
  "settings",
] as const;

export function RoomScreen() {
  const room = useRoom();
  if (!room) return <RoomNotFound />;
  return (
    <Screen title={room.name}>
      <Text>
        {room.members.length} members · {room.currency}
      </Text>
      {sections.map((section) => (
        <Link
          key={section}
          href={{
            pathname: `/rooms/[roomId]/${section}`,
            params: { roomId: room.id },
          }}
          style={{
            paddingVertical: 12,
            fontSize: 18,
            color: "#087f70",
            textTransform: "capitalize",
          }}
        >
          {section}
        </Link>
      ))}
      <Link href="/rooms">All rooms</Link>
      <Link
        href="/dashboard"
        onPress={() => useDashboardStore.getState().selectRoom(room.id)}
      >
        Room dashboard
      </Link>
    </Screen>
  );
}

export function RoomNotFound() {
  return (
    <Screen title="Room unavailable">
      <EmptyState
        title="Room not found"
        description="Local rooms reset when the app restarts. Create a room to continue."
      />
      <Link href="/rooms">Go to rooms</Link>
    </Screen>
  );
}
