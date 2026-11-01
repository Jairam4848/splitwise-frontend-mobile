import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import type { Room } from "@/types/room";
import { Pressable, StyleSheet, View } from "react-native";
import Animated from "react-native-reanimated";
import { dashboardEnter } from "../animations";
import { monthKey, monthLabel, shiftMonth } from "../calculations";

type DashboardRoomControlsProps = {
  room: Room;
  period: string;
  isSample: boolean;
  setPeriod: (period: string) => void;
  onRooms: () => void;
};

export function DashboardRoomControls({
  room,
  period,
  isSample,
  setPeriod,
  onRooms,
}: DashboardRoomControlsProps) {
  return (
    <Animated.View entering={dashboardEnter(50)} style={styles.roomControls}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Switch room. Current room: ${room.name}`}
        onPress={onRooms}
        style={styles.roomSelector}
      >
        <View style={styles.roomIcon}>
          <BrandIcon name="home" size={18} color={colors.orangeInk} />
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <BrandText
            weight="semibold"
            style={styles.roomName}
            numberOfLines={1}
          >
            {room.name}
          </BrandText>
          <BrandText style={styles.roomDetail}>
            {room.members.length} roommates · {room.currency}
          </BrandText>
        </View>
        <View style={{ transform: [{ rotate: "90deg" }] }}>
          <BrandIcon name="chevron" size={15} color={colors.muted} />
        </View>
      </Pressable>
      <View style={styles.periodRow}>
        <View>
          <BrandText weight="displaySemibold" style={styles.periodTitle}>
            {monthLabel(period)}
          </BrandText>
          <BrandText style={styles.periodSubtitle}>
            A little less math. A lot more home.
          </BrandText>
        </View>
        <View style={styles.periodActions}>
          {period !== monthKey() ? (
            <Pressable
              accessibilityRole="button"
              onPress={() => setPeriod(monthKey())}
              style={styles.today}
            >
              <BrandText style={styles.todayText}>Today</BrandText>
            </Pressable>
          ) : null}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Previous month"
            onPress={() => setPeriod(shiftMonth(period, -1))}
            style={styles.monthArrow}
          >
            <View style={{ transform: [{ rotate: "180deg" }] }}>
              <BrandIcon name="chevron" size={15} />
            </View>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Next month"
            onPress={() => setPeriod(shiftMonth(period, 1))}
            style={styles.monthArrow}
          >
            <BrandIcon name="chevron" size={15} />
          </Pressable>
        </View>
      </View>
      {isSample ? (
        <View style={styles.sampleRow}>
          <View style={styles.sampleBadge}>
            <BrandText weight="semibold" style={styles.sampleText}>
              SAMPLE ROOM
            </BrandText>
          </View>
          <BrandText style={styles.sampleHint}>
            A six-person home, just to explore.
          </BrandText>
        </View>
      ) : null}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  roomControls: { gap: 18 },
  roomSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 12,
  },
  roomIcon: {
    padding: 7,
    backgroundColor: colors.orangeLight,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  roomName: { fontSize: 13 },
  roomDetail: { fontSize: 10, color: colors.muted },
  periodRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  periodTitle: { fontSize: 23, letterSpacing: -0.6 },
  periodSubtitle: { fontSize: 10, color: colors.muted, marginTop: 5 },
  periodActions: { flexDirection: "row", alignItems: "center", gap: 2 },
  monthArrow: {
    width: 33,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  today: { minHeight: 44, justifyContent: "center", paddingHorizontal: 3 },
  todayText: { fontSize: 9, color: colors.orangeInk },
  sampleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    flexWrap: "wrap",
    marginTop: -3,
  },
  sampleBadge: {
    backgroundColor: colors.orangeLight,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 5,
  },
  sampleText: { fontSize: 7, letterSpacing: 0.8, color: colors.orangeInk },
  sampleHint: { fontSize: 9, color: colors.muted },
});
