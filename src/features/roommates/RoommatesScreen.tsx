import { useMemo, useState } from "react";
import { FlatList, Keyboard, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { dashboardSummary, monthKey } from "@/features/dashboard/calculations";
import { ContributionForm } from "@/features/dashboard/DashboardForms";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { useAuthStore } from "@/store/authStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useExpenseStore } from "@/store/expenseStore";
import type { Room } from "@/types/room";
import type { RoommateFilter } from "@/types/roommate";
import { AddRoommateSheet } from "./components/AddRoommateSheet";
import { RoommateCard } from "./components/RoommateCard";
import { RoommatesOverview } from "./components/RoommatesOverview";
import { EditContributionsSheet } from "./components/EditContributionsSheet";
import { MonthlyCollectionCard } from "@/components/dashboard/MonthlyCollectionCard";

export function RoommatesScreen() {
  const room = useRoom();
  return room ? <Roommates key={room.id} room={room} /> : <RoomNotFound />;
}

function Roommates({ room }: { room: Room }) {
  const [period, setPeriod] = useState(() => monthKey());
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<RoommateFilter>("all");
  const [sheet, setSheet] = useState<
    { kind: "add" } | { kind: "contribution" | "edit"; memberId: string } | null
  >(null);
  const expenses = useExpenseStore((state) => state.expenses);
  const reimbursements = useExpenseStore((state) => state.reimbursements);
  const contributions = useDashboardStore((state) => state.contributions);
  const budgets = useDashboardStore((state) => state.monthlyBudgets);
  const userId = useAuthStore((state) => state.user?.id);
  const summary = useMemo(
    () =>
      dashboardSummary(
        room,
        expenses,
        contributions,
        period,
        undefined,
        budgets,
        reimbursements,
      ),
    [room, expenses, contributions, period, budgets, reimbursements],
  );
  const members = useMemo(
    () =>
      summary.members.filter(
        (member) =>
          member.name
            .toLocaleLowerCase()
            .includes(query.trim().toLocaleLowerCase()) &&
          (filter === "all" ||
            (filter === "pending"
              ? member.remaining > 0
              : member.required > 0 && member.remaining <= 0)),
      ),
    [summary.members, query, filter],
  );
  function close() {
    Keyboard.dismiss();
    setSheet(null);
  }

  return (
    <SafeAreaView style={styles.root} edges={["left", "right"]}>
      <FlatList
        style={styles.list}
        data={members}
        keyExtractor={(member) => member.id}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View style={{ gap: 12, marginBottom: 10 }}>
            <MonthlyCollectionCard room={room} summary={summary} />
            <RoommatesOverview
              roomName={room.name}
              count={room.members.length}
              covered={summary.paidCount}
              pending={summary.pendingCount}
              period={period}
              query={query}
              filter={filter}
              onPeriod={setPeriod}
              onQuery={setQuery}
              onFilter={setFilter}
              onAdd={() => {
                Keyboard.dismiss();
                setSheet({ kind: "add" });
              }}
            />
          </View>
        }
        renderItem={({ item }) => (
          <RoommateCard
            member={item}
            index={room.members.findIndex((member) => member.id === item.id)}
            currency={room.currency}
            isYou={userId === item.id}
            isMaintainer={
              item.id === (room.maintainerId ?? room.members[0]?.id)
            }
            hasBudget={summary.monthlyBudget !== null}
            onEdit={() => {
              Keyboard.dismiss();
              setSheet({ kind: "edit", memberId: item.id });
            }}
            onRecord={() => {
              Keyboard.dismiss();
              setSheet({ kind: "contribution", memberId: item.id });
            }}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <BrandIcon name="users" size={28} color="#9B7EAD" />
            <BrandText weight="semibold" style={styles.emptyTitle}>
              No roommates match this view
            </BrandText>
            <BrandText style={styles.emptyText}>
              Try another name or view everyone in the room.
            </BrandText>
            <Pressable
              accessibilityRole="button"
              style={styles.clear}
              onPress={() => {
                setQuery("");
                setFilter("all");
              }}
            >
              <BrandText weight="semibold" style={styles.link}>
                Show everyone
              </BrandText>
            </Pressable>
          </View>
        }
        ListFooterComponent={
          <BrandText style={styles.note}>
            Contribution totals cover the selected month. Direct repayments
            between roommates appear separately in Settle.
          </BrandText>
        }
      />
      {sheet?.kind === "add" ? (
        <AddRoommateSheet room={room} onClose={close} />
      ) : null}
      {sheet?.kind === "edit" ? (
        <EditContributionsSheet
          key={`${room.id}-${period}-${sheet.memberId}`}
          room={room}
          memberId={sheet.memberId}
          period={period}
          onClose={close}
        />
      ) : null}
      {sheet?.kind === "contribution" ? (
        <DashboardSheet title="Record a contribution" visible onClose={close}>
          <ContributionForm
            key={`${room.id}-${period}-${sheet.memberId}`}
            room={room}
            period={period}
            initialMemberId={sheet.memberId}
            onSaved={close}
          />
        </DashboardSheet>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F9F6FA" },
  list: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 18,
  },
  empty: {
    padding: 18,
    alignItems: "center",
    gap: 10,
    backgroundColor: "#FFFDFA",
    borderRadius: 20,
  },
  emptyTitle: { fontSize: 14, textAlign: "center" },
  emptyText: {
    fontSize: 12,
    color: "#8B8092",
    lineHeight: 19,
    textAlign: "center",
  },
  clear: { minHeight: 44, justifyContent: "center" },
  link: { fontSize: 12, color: "#76648D" },
  note: {
    fontSize: 10,
    lineHeight: 18,
    textAlign: "center",
    color: "#93879A",
    padding: 10,
  },
});
