import { ActivityList } from "@/components/dashboard/ActivityList";
import { SectionHeading } from "@/components/dashboard/DashboardUI";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { MonthlyCollectionCard } from "@/components/dashboard/MonthlyCollectionCard";
import { SpendingChart } from "@/components/dashboard/SpendingChart";
import { colors } from "@/constants/colors";
import type { DashboardSheetName, RoomSection } from "@/types/dashboard";
import { router, Stack } from "expo-router";
import { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import Animated from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import { dashboardEnter } from "./animations";
import { monthKey } from "./calculations";
import { DashboardContributions } from "./components/DashboardContributions";
import { DashboardEmptyState } from "./components/DashboardEmptyState";
import { AppHeader } from "@/components/layout/AppHeader";
import { useNavigationStore } from "@/store/navigationStore";
import { DashboardQuickActions } from "./components/DashboardQuickActions";
import { DashboardRoomControls } from "./components/DashboardRoomControls";
import { DashboardSheets } from "./components/DashboardSheets";
import { DashboardUpcomingBills } from "./components/DashboardUpcomingBills";
import { loadSampleRoom } from "./sample";
import { useDashboardData } from "./useDashboardData";

export function DashboardScreen() {
  const { width } = useWindowDimensions();
  const wide = width >= 850;
  const { rooms, room, sampleRoomId, summary, dueBills, period, setPeriod } =
    useDashboardData();
  const [sheet, setSheet] = useState<DashboardSheetName | null>(null);
  const [memberId, setMemberId] = useState<string>();
  useEffect(() => {
    useNavigationStore.getState().setDashboardActions({
      onHome: () => setPeriod(monthKey()),
    });
    return () => useNavigationStore.getState().setDashboardActions(null);
  }, [setPeriod]);

  function roomRoute(section: RoomSection) {
    setSheet(null);
    if (room) {
      router.push({
        pathname: `/rooms/[roomId]/${section}`,
        params: { roomId: room.id },
      });
    } else {
      router.push("/rooms/create");
    }
  }

  function recordFor(id?: string) {
    setMemberId(id);
    setSheet("record");
  }

  if (!room || !summary) {
    return (
      <DashboardEmptyState
        onExploreSample={() => {
          loadSampleRoom();
          setPeriod(monthKey());
        }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.root} edges={["left", "right"]}>
      <Stack.Screen
        options={{
          header: () => (
            <AppHeader
              roomId={room.id}
              hasDueBills={dueBills.length > 0}
              onBills={() => setSheet("bills")}
            />
          ),
        }}
      />
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <DashboardRoomControls
          room={room}
          period={period}
          isSample={room.id === sampleRoomId}
          setPeriod={setPeriod}
          onRooms={() => setSheet("rooms")}
        />

        <View style={[styles.columns, wide && styles.wideColumns]}>
          <View style={[styles.column, wide && styles.wideColumn]}>
            <Animated.View entering={dashboardEnter(100)}>
              <OverviewCard
                summary={summary}
                currency={room.currency}
                onMembers={() => setSheet("members")}
                onPlan={() => setSheet("plan")}
              />
            </Animated.View>
            <DashboardQuickActions
              onExpenses={() => setSheet("expense")}
              onContribution={() => recordFor()}
              onMembers={() => roomRoute("members")}
            />
            <MonthlyCollectionCard room={room} summary={summary} />
            <DashboardContributions
              room={room}
              summary={summary}
              onMembers={() => setSheet("members")}
              onRecord={recordFor}
            />
            <View>
              <SectionHeading
                title="Recent activity"
                action="See all"
                onPress={() => setSheet("activity")}
              />
              <ActivityList
                summary={summary}
                members={room.members}
                currency={room.currency}
              />
            </View>
          </View>

          <View style={[styles.column, wide && styles.wideColumn]}>
            <Animated.View entering={dashboardEnter(230)}>
              <SectionHeading
                title="Where it all goes"
                action="Reports"
                onPress={() => roomRoute("reports")}
              />
              <SpendingChart summary={summary} currency={room.currency} />
            </Animated.View>
            <DashboardUpcomingBills
              dueBills={dueBills}
              currency={room.currency}
              onBills={() => setSheet("bills")}
            />
          </View>
        </View>
      </ScrollView>

      <DashboardSheets
        sheet={sheet}
        rooms={rooms}
        room={room}
        summary={summary}
        period={period}
        memberId={memberId}
        dueBills={dueBills}
        onClose={() => setSheet(null)}
        onRecord={recordFor}
        onRoomRoute={roomRoute}
        onAddExpense={() => setSheet("expense")}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  scroll: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    paddingHorizontal: 14,
    paddingBottom: 12,
    gap: 12,
  },
  columns: { gap: 14 },
  wideColumns: { flexDirection: "row", alignItems: "flex-start", gap: 18 },
  column: { gap: 14, minWidth: 0 },
  wideColumn: { flex: 1 },
});
