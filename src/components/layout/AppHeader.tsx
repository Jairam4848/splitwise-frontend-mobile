import { BrandMark } from "@/components/brand/BrandMark";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar, IconButton } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, { FadeInDown, ReduceMotion } from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuthStore } from "@/store/authStore";
import { useRoomStore } from "@/store/roomStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { monthKey } from "@/features/dashboard/calculations";
import { HeaderBillsSheet } from "./HeaderBillsSheet";

type AppHeaderProps = {
  roomId?: string;
  hasDueBills?: boolean;
  onBills?: () => void;
};

export function AppHeader({ roomId, hasDueBills, onBills }: AppHeaderProps) {
  const user = useAuthStore((state) => state.user);
  const rooms = useRoomStore((state) => state.rooms);
  const selectedRoomId = useDashboardStore((state) => state.selectedRoomId);
  const bills = useDashboardStore((state) => state.bills);
  const [billsOpen, setBillsOpen] = useState(false);
  const room = roomId
    ? rooms.find((item) => item.id === roomId)
    : (rooms.find((item) => item.id === selectedRoomId) ?? rooms[0]);
  const period = monthKey();
  const dueBills = bills
    .filter(
      (bill) =>
        bill.roomId === room?.id && monthKey(new Date(bill.dueAt)) === period,
    )
    .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
  return (
    <SafeAreaView edges={["top", "left", "right"]} style={styles.safeArea}>
      <Animated.View
        entering={FadeInDown.duration(430).reduceMotion(ReduceMotion.System)}
        style={styles.header}
      >
        <View style={styles.headerBrand}>
          <BrandMark size={40} />
          <View style={styles.greetingCopy}>
            <BrandText weight="medium" style={styles.eyebrow}>
              YOUR SHARED SPACE
            </BrandText>
            <BrandText
              weight="displaySemibold"
              style={styles.greeting}
              numberOfLines={1}
            >
              {user ? `Hey, ${user.name.split(" ")[0]}.` : "Hey, roomie."}
            </BrandText>
          </View>
        </View>
        <View style={styles.headerActions}>
          <IconButton
            icon="bell"
            label="View upcoming bills"
            onPress={onBills ?? (() => setBillsOpen(true))}
          >
            {(hasDueBills ?? dueBills.length > 0) ? (
              <View style={styles.notificationDot} />
            ) : null}
          </IconButton>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Your profile"
            onPress={() => router.navigate("/profile")}
            style={styles.profileButton}
          >
            <Avatar name={user?.name ?? "Roomie"} size={40} />
          </Pressable>
        </View>
      </Animated.View>
      {billsOpen ? (
        <HeaderBillsSheet
          room={room}
          bills={dueBills}
          period={period}
          onClose={() => setBillsOpen(false)}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: colors.paper },
  greetingCopy: { flex: 1, minWidth: 0 },
  header: {
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  headerBrand: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 8,
    letterSpacing: 1.8,
    color: colors.muted,
  },
  greeting: { fontSize: 20, letterSpacing: -0.5 },
  headerActions: { flexDirection: "row", gap: 9, alignItems: "center" },
  profileButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.orange,
    position: "absolute",
    top: 6,
    right: 6,
  },
});
