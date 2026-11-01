import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import {
  Avatar,
  SectionHeading,
  Surface,
} from "@/components/dashboard/DashboardUI";
import { EmptyState } from "@/components/EmptyState";
import { Screen } from "@/components/Screen";
import { colors } from "@/constants/colors";
import { useRoom } from "@/features/rooms/useRoom";
import { calculateBalances } from "@/lib/calculations";
import { formatCurrency } from "@/lib/currency";
import { useDashboardStore } from "@/store/dashboardStore";
import { useExpenseStore } from "@/store/expenseStore";
import { Link, router, Stack } from "expo-router";
import { useMemo, useState } from "react";
import { AddExpenseSheet } from "@/features/expenses/components/AddExpenseSheet";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { RoomOverviewCard } from "./components/RoomOverviewCard";
import { RoomTools } from "./components/RoomTools";

export function RoomScreen() {
  const room = useRoom();
  const [expenseOpen, setExpenseOpen] = useState(false);
  const allExpenses = useExpenseStore((state) => state.expenses);
  const allPayments = useExpenseStore((state) => state.payments);
  const overview = useMemo(() => {
    if (!room) return null;
    const expenses = allExpenses.filter(
      (expense) => expense.roomId === room.id,
    );
    const payments = allPayments.filter(
      (payment) => payment.roomId === room.id,
    );
    const balances = calculateBalances(room.members, expenses, payments);
    return {
      count: expenses.length,
      spent: expenses.reduce((sum, expense) => sum + expense.amount, 0),
      outstanding: Object.values(balances).reduce(
        (sum, balance) => sum + Math.max(0, balance),
        0,
      ),
      recent: [...expenses]
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
        .slice(0, 3),
    };
  }, [room, allExpenses, allPayments]);
  if (!room || !overview) return <RoomNotFound />;
  const route = (section: "expenses" | "members" | "settings" | "settlement") =>
    router.push({
      pathname: `/rooms/[roomId]/${section}`,
      params: { roomId: room.id },
    });

  return (
    <SafeAreaView style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <Link href="/rooms" asChild>
          <Pressable accessibilityRole="link" style={styles.back}>
            <View style={styles.backIcon}>
              <BrandIcon name="chevron" size={17} />
            </View>
            <BrandText weight="medium" style={styles.backLabel}>
              Rooms
            </BrandText>
          </Pressable>
        </Link>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Room settings"
          onPress={() => route("settings")}
          style={styles.settings}
        >
          <BrandText weight="medium" style={styles.settingsLabel}>
            Manage room
          </BrandText>
          <BrandIcon name="chevron" size={14} color="#49674A" />
        </Pressable>
      </View>
      <ScrollView
        style={styles.scroll}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.roomHeading}>
          <View style={styles.roomSymbol}>
            <BrandIcon name="home" size={26} color="#49674A" />
          </View>
          <View style={styles.intro}>
            <BrandText
              accessibilityRole="header"
              weight="displaySemibold"
              style={styles.name}
            >
              {room.name}
            </BrandText>
            <View style={styles.meta}>
              <BrandIcon name="users" size={15} color={colors.muted} />
              <BrandText style={styles.muted}>
                {room.members.length}{" "}
                {room.members.length === 1 ? "roommate" : "roommates"}
              </BrandText>
              <View style={styles.dot} />
              <BrandText weight="medium" style={styles.currency}>
                {room.currency}
              </BrandText>
            </View>
          </View>
        </View>
        <RoomOverviewCard
          spent={overview.spent}
          outstanding={overview.outstanding}
          count={overview.count}
          currency={room.currency}
          onAddExpense={() => setExpenseOpen(true)}
          onSettle={() => route("settlement")}
        />
        <RoomTools roomId={room.id} />
        <View>
          <SectionHeading
            title="Roommates"
            action="View all"
            onPress={() => route("members")}
          />
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.avatars}
          >
            {room.members.map((member, index) => (
              <Pressable
                key={member.id}
                accessibilityRole="button"
                accessibilityLabel={`View roommates, ${member.name}`}
                onPress={() => route("members")}
                style={styles.member}
              >
                <Avatar name={member.name} index={index} size={43} />
                <BrandText
                  weight="medium"
                  style={styles.memberName}
                  numberOfLines={1}
                >
                  {member.name.split(" ")[0]}
                </BrandText>
              </Pressable>
            ))}
          </ScrollView>
        </View>
        <View>
          <SectionHeading
            title="Latest expenses"
            action="See all"
            onPress={() => route("expenses")}
          />
          <Surface style={styles.recent}>
            {overview.recent.length ? (
              overview.recent.map((expense, index) => (
                <Pressable
                  key={expense.id}
                  accessibilityRole="button"
                  onPress={() => route("expenses")}
                  style={({ pressed }) => [
                    styles.expense,
                    index > 0 && styles.expenseBorder,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.expenseIcon}>
                    <BrandIcon
                      name="receipt"
                      size={19}
                      color={colors.lilacInk}
                    />
                  </View>
                  <View style={styles.expenseCopy}>
                    <BrandText
                      weight="semibold"
                      numberOfLines={2}
                      style={styles.expenseName}
                    >
                      {expense.description}
                    </BrandText>
                    <BrandText style={styles.expenseDate}>
                      {new Date(expense.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </BrandText>
                  </View>
                  <BrandText weight="semibold" style={styles.expenseAmount}>
                    {formatCurrency(expense.amount, room.currency)}
                  </BrandText>
                </Pressable>
              ))
            ) : (
              <View style={styles.empty}>
                <BrandIcon name="basket" size={28} color={colors.orangeInk} />
                <BrandText weight="semibold" style={styles.emptyTitle}>
                  A fresh start for your room
                </BrandText>
                <BrandText style={styles.emptyCopy}>
                  The first grocery run or shared bill? Add it above and keep
                  everyone in the loop.
                </BrandText>
              </View>
            )}
          </Surface>
        </View>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            useDashboardStore.getState().selectRoom(room.id);
            router.push("/dashboard");
          }}
          style={({ pressed }) => [
            styles.dashboardLink,
            pressed && styles.pressed,
          ]}
        >
          <View style={styles.dashboardIcon}>
            <BrandIcon name="chart" size={21} color={colors.sageInk} />
          </View>
          <View style={styles.expenseCopy}>
            <BrandText weight="semibold" style={styles.expenseName}>
              Monthly overview
            </BrandText>
            <BrandText style={styles.muted}>
              Budgets, contributions & spending
            </BrandText>
          </View>
          <BrandIcon name="arrow" size={18} color={colors.sageInk} />
        </Pressable>
      </ScrollView>
      <AddExpenseSheet
        room={room}
        visible={expenseOpen}
        onClose={() => setExpenseOpen(false)}
      />
    </SafeAreaView>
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

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F6F2" },
  scroll: { flex: 1 },
  header: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E8E0",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  back: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingRight: 12,
  },
  backIcon: { transform: [{ rotate: "180deg" }] },
  backLabel: { fontSize: 13 },
  settings: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    paddingHorizontal: 10,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E0E5DA",
  },
  settingsLabel: { fontSize: 11, color: "#49674A" },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
    gap: 18,
  },
  roomHeading: { flexDirection: "row", alignItems: "center", gap: 13 },
  roomSymbol: {
    width: 50,
    height: 54,
    borderRadius: 17,
    backgroundColor: "#E6ECDF",
    alignItems: "center",
    justifyContent: "center",
  },
  intro: { flex: 1, minWidth: 0, gap: 7 },
  name: { fontSize: 26, lineHeight: 32, letterSpacing: -0.7 },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  muted: { fontSize: 12, lineHeight: 19, color: colors.muted },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: colors.muted },
  currency: {
    fontSize: 10,
    color: colors.sageInk,
    backgroundColor: colors.sage,
    borderRadius: 5,
    paddingHorizontal: 6,
    paddingVertical: 3,
  },
  avatars: { gap: 10, paddingVertical: 5 },
  member: { width: 60, alignItems: "center", gap: 8, minHeight: 72 },
  memberName: { fontSize: 10, maxWidth: 60, color: "#596358" },
  recent: {
    paddingVertical: 3,
    backgroundColor: "#FFFFFF",
    borderColor: "#E5E8E0",
    borderRadius: 18,
  },
  expense: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 13,
    flexWrap: "wrap",
  },
  expenseBorder: { borderTopWidth: 1, borderTopColor: colors.line },
  expenseIcon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#EEF1E9",
    alignItems: "center",
    justifyContent: "center",
  },
  expenseCopy: { flex: 1, minWidth: 90, gap: 4 },
  expenseName: { fontSize: 13, lineHeight: 19 },
  expenseDate: { fontSize: 10, color: colors.muted },
  expenseAmount: { fontSize: 13, flexShrink: 1 },
  empty: { alignItems: "center", paddingVertical: 24, gap: 10 },
  emptyTitle: { fontSize: 14, textAlign: "center" },
  emptyCopy: {
    maxWidth: 285,
    fontSize: 12,
    lineHeight: 20,
    color: colors.muted,
    textAlign: "center",
  },
  dashboardLink: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E8E0",
    borderRadius: 18,
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  dashboardIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: colors.sage,
    alignItems: "center",
    justifyContent: "center",
  },
  pressed: { opacity: 0.65 },
});
