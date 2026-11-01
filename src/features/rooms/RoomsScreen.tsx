import { Link, router, Stack } from "expo-router";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { useAuthStore } from "@/store/authStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useRoomStore } from "@/store/roomStore";
import { RoomListCard } from "./components/RoomListCard";
import { RoomsEmptyState } from "./components/RoomsEmptyState";

export function RoomsScreen() {
  const rooms = useRoomStore((state) => state.rooms);
  const user = useAuthStore((state) => state.user);
  const selectedRoomId = useDashboardStore((state) => state.selectedRoomId);
  return (
    <SafeAreaView style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <Link href="/dashboard" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Back to dashboard"
            style={styles.back}
          >
            <View style={styles.backArrow}>
              <BrandIcon name="chevron" size={17} />
            </View>
            <BrandMark size={25} />
            <BrandText weight="semibold" style={styles.brand}>
              Split Wise
            </BrandText>
          </Pressable>
        </Link>
        <Link href="/profile" asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Your profile"
            style={styles.profile}
          >
            <Avatar name={user?.name ?? "Roomie"} size={36} />
          </Pressable>
        </Link>
      </View>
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
        ListFooterComponent={
          <BrandText style={styles.footer}>
            Preview mode · Rooms reset when the app restarts.
          </BrandText>
        }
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
  header: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: { minHeight: 44, flexDirection: "row", alignItems: "center", gap: 9 },
  backArrow: { transform: [{ rotate: "180deg" }] },
  brand: { fontSize: 15, letterSpacing: -0.3 },
  profile: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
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
  footer: {
    textAlign: "center",
    fontSize: 10,
    lineHeight: 17,
    color: colors.muted,
    marginTop: 24,
    paddingHorizontal: 12,
  },
});
