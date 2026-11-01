import { BrandButton } from "@/components/brand/BrandButton";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { useDashboardStore } from "@/store/dashboardStore";
import { useRoomStore } from "@/store/roomStore";
import { router } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RoomListCard } from "./components/RoomListCard";
import { RoomsEmptyState } from "./components/RoomsEmptyState";

export function RoomsScreen() {
  const rooms = useRoomStore((state) => state.rooms);
  const selectedRoomId = useDashboardStore((state) => state.selectedRoomId);
  return (
    <SafeAreaView style={styles.root} edges={["left", "right"]}>
      <FlatList
        style={styles.list}
        data={rooms}
        keyExtractor={(room) => room.id}
        renderItem={({ item }) => (
          <RoomListCard room={item} selected={item.id === selectedRoomId} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ItemSeparatorComponent={RoomSeparator}
        ListHeaderComponent={
          <View style={styles.intro}>
            <BrandText weight="semibold" style={styles.eyebrow}>
              YOUR SHARED SPACES
            </BrandText>
            <BrandText
              accessibilityRole="header"
              weight="displaySemibold"
              style={styles.title}
            >
              Your rooms.
            </BrandText>
            <BrandText style={styles.subtitle}>
              A place for your people. A little less figuring it all out.
            </BrandText>
            {rooms.length > 0 ? (
              <View style={styles.create}>
                <BrandButton
                  title="Create a new room"
                  onPress={() => router.push("/rooms/create")}
                />
                <BrandText weight="medium" style={styles.count}>
                  {rooms.length}{" "}
                  {rooms.length === 1 ? "SHARED SPACE" : "SHARED SPACES"}
                </BrandText>
              </View>
            ) : null}
          </View>
        }
        ListEmptyComponent={RoomsEmptyState}
      />
    </SafeAreaView>
  );
}

function RoomSeparator() {
  return <View style={styles.separator} />;
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  list: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 28,
  },
  intro: { gap: 11, marginBottom: 24 },
  eyebrow: { fontSize: 9, letterSpacing: 1.7, color: colors.orangeInk },
  title: { fontSize: 37, letterSpacing: -1.1, lineHeight: 44 },
  subtitle: {
    fontSize: 13,
    lineHeight: 21,
    maxWidth: 350,
    color: colors.muted,
  },
  create: { marginTop: 9, gap: 24 },
  count: { fontSize: 9, letterSpacing: 1.2, color: colors.muted },
  separator: { height: 14 },
});
