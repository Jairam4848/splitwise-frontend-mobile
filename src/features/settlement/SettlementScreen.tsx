import { useMemo, useState } from "react";
import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { SectionHeading } from "@/components/dashboard/DashboardUI";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { calculateBalances, calculateSettlements } from "@/lib/calculations";
import { formatCurrency } from "@/lib/currency";
import { useExpenseStore } from "@/store/expenseStore";
import type { Settlement } from "@/types/payment";
import type { Room } from "@/types/room";
import { RecordSettlementSheet } from "./components/RecordSettlementSheet";
import { RoomBalances } from "./components/RoomBalances";
import { SettlementSuggestion } from "./components/SettlementSuggestion";
import { PendingReimbursements } from "@/features/reimbursements/PendingReimbursements";
import { ExpenseDetailsSheet } from "@/features/expenses/components/ExpenseDetailsSheet";
import type { Expense } from "@/types/expense";

export function SettlementScreen() {
  const room = useRoom();
  return room ? <RoomSettlement key={room.id} room={room} /> : <RoomNotFound />;
}

function RoomSettlement({ room }: { room: Room }) {
  const expenses = useExpenseStore((state) => state.expenses);
  const payments = useExpenseStore((state) => state.payments);
  const [selected, setSelected] = useState<Settlement | null>(null);
  const [selectedExpense, setSelectedExpense] = useState<Expense | null>(null);
  const data = useMemo(() => {
    const roomExpenses = expenses.filter((item) => item.roomId === room.id);
    const roomPayments = payments.filter((item) => item.roomId === room.id);
    const balances = calculateBalances(
      room.members,
      roomExpenses,
      roomPayments,
    );
    return {
      balances,
      settlements: calculateSettlements(balances),
      outstanding: Object.values(balances).reduce(
        (sum, amount) => sum + Math.max(0, amount),
        0,
      ),
      settledCount: Object.values(balances).filter((amount) => amount === 0)
        .length,
      expenseCount: roomExpenses.filter((item) => !item.fundingSource).length,
      payments: [...roomPayments].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt),
      ),
    };
  }, [room, expenses, payments]);
  const route = (section: "expenses" | "members" | "payments") =>
    router.navigate({
      pathname: `/rooms/[roomId]/${section}`,
      params: { roomId: room.id },
    });
  const name = (id: string) =>
    room.members.find((member) => member.id === id)?.name ?? "Roommate";

  return (
    <SafeAreaView style={styles.root} edges={["left", "right"]}>
      <FlatList
        style={styles.list}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        data={data.settlements}
        keyExtractor={(item) => `${item.fromMemberId}-${item.toMemberId}`}
        ListHeaderComponent={
          <View style={styles.intro}>
            <View style={styles.titleRow}>
              <View style={styles.copy}>
                <BrandText
                  accessibilityRole="header"
                  weight="displaySemibold"
                  style={styles.title}
                >
                  Settle up
                </BrandText>
                <BrandText style={styles.muted}>{room.name}</BrandText>
              </View>
              <View style={styles.headingIcon}>
                <BrandIcon name="wallet" size={24} color="#54765C" />
              </View>
            </View>
            <View style={styles.summary}>
              <View style={styles.summaryHeading}>
                <BrandText weight="medium" style={styles.summaryLabel}>
                  Remaining between roommates
                </BrandText>
                <BrandIcon
                  name={data.outstanding ? "wallet" : "check"}
                  size={20}
                  color="#C9E4B3"
                />
              </View>
              <BrandText
                weight="displaySemibold"
                style={styles.total}
                numberOfLines={1}
                adjustsFontSizeToFit
              >
                {formatCurrency(data.outstanding, room.currency)}
              </BrandText>
              <View style={styles.stats}>
                <View>
                  <BrandText weight="semibold" style={styles.statValue}>
                    {data.settlements.length}
                  </BrandText>
                  <BrandText style={styles.statLabel}>
                    suggested transfers
                  </BrandText>
                </View>
                <View>
                  <BrandText weight="semibold" style={styles.statValue}>
                    {data.settledCount}/{room.members.length}
                  </BrandText>
                  <BrandText style={styles.statLabel}>
                    roommates settled
                  </BrandText>
                </View>
              </View>
            </View>
            <View>
              <SectionHeading title="Suggested payments" />
              <BrandText style={styles.muted}>
                A simple way to clear shared purchase balances. Record each
                transfer after it’s completed.
              </BrandText>
            </View>
            <PendingReimbursements room={room} onSelect={setSelectedExpense} />
          </View>
        }
        renderItem={({ item }) => (
          <SettlementSuggestion
            settlement={item}
            room={room}
            onRecord={() => setSelected(item)}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.check}>
              <BrandIcon name="check" size={28} color="#4F7959" />
            </View>
            <BrandText weight="displaySemibold" style={styles.emptyTitle}>
              {data.expenseCount ? "Everyone is settled up" : "A clean slate"}
            </BrandText>
            <BrandText style={styles.emptyText}>
              {room.members.length < 2
                ? "Add a roommate to start sharing expenses and repayments."
                : data.expenseCount
                  ? "No repayments are needed. You’re all square."
                  : "There are no shared purchases to settle yet."}
            </BrandText>
            <Pressable
              accessibilityRole="button"
              style={styles.emptyAction}
              onPress={() =>
                route(room.members.length < 2 ? "members" : "expenses")
              }
            >
              <BrandText weight="semibold" style={styles.link}>
                {room.members.length < 2 ? "Manage roommates" : "View expenses"}
              </BrandText>
            </Pressable>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <View>
              <SectionHeading title="Roommate balances" />
              <RoomBalances room={room} balances={data.balances} />
            </View>
            <View>
              <SectionHeading
                title="Recent repayments"
                action="See all"
                onPress={() => route("payments")}
              />
              {data.payments.length ? (
                <View style={styles.history}>
                  {data.payments.slice(0, 5).map((payment, index) => (
                    <View
                      key={payment.id}
                      style={[
                        styles.payment,
                        index > 0 && styles.paymentBorder,
                      ]}
                    >
                      <View style={styles.paymentIcon}>
                        <BrandIcon name="check" size={17} color="#54765C" />
                      </View>
                      <View style={styles.copy}>
                        <BrandText weight="medium" style={styles.paymentName}>
                          {name(payment.fromMemberId)} →{" "}
                          {name(payment.toMemberId)}
                        </BrandText>
                        <BrandText style={styles.date}>
                          {new Date(payment.createdAt).toLocaleDateString(
                            "en-IN",
                            { day: "numeric", month: "short", year: "numeric" },
                          )}
                        </BrandText>
                      </View>
                      <BrandText weight="semibold" style={styles.paymentAmount}>
                        {formatCurrency(payment.amount, room.currency)}
                      </BrandText>
                    </View>
                  ))}
                </View>
              ) : (
                <BrandText style={styles.muted}>
                  Completed repayments will appear here after you record them.
                </BrandText>
              )}
            </View>
            <BrandText style={styles.note}>
              Suggested transfers cover legacy direct purchases. Room-fund
              purchases and personal advances are tracked in the room ledger;
              reimburse personal advances from the original bill above.
            </BrandText>
          </View>
        }
      />
      {selected ? (
        <RecordSettlementSheet
          room={room}
          settlement={selected}
          onClose={() => setSelected(null)}
        />
      ) : null}
      {selectedExpense ? (
        <ExpenseDetailsSheet
          expense={selectedExpense}
          room={room}
          onClose={() => setSelectedExpense(null)}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F7F1" },
  list: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 28,
  },
  intro: { gap: 20, marginBottom: 15 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  copy: { flex: 1, minWidth: 90, gap: 5 },
  title: { fontSize: 30, letterSpacing: -0.8 },
  muted: { fontSize: 12, lineHeight: 20, color: "#7B857B" },
  headingIcon: {
    width: 50,
    height: 50,
    borderRadius: 17,
    backgroundColor: "#E6EEDE",
    alignItems: "center",
    justifyContent: "center",
  },
  summary: {
    backgroundColor: "#2F493B",
    borderRadius: 24,
    padding: 21,
    gap: 16,
  },
  summaryHeading: { flexDirection: "row", alignItems: "center", gap: 10 },
  summaryLabel: { flex: 1, color: "#CDDDC9", fontSize: 12 },
  total: { fontSize: 36, color: "#FFFFFF", letterSpacing: -1 },
  stats: {
    borderTopWidth: 1,
    borderTopColor: "#536A56",
    paddingTop: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
  statValue: { color: "#DEEDC9", fontSize: 18 },
  statLabel: { color: "#BFCDBA", fontSize: 10, marginTop: 4 },
  empty: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#E0E8DD",
    padding: 24,
    alignItems: "center",
    gap: 12,
  },
  check: {
    width: 57,
    height: 57,
    borderRadius: 21,
    backgroundColor: "#EBF2E4",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { fontSize: 22, textAlign: "center" },
  emptyText: {
    color: "#7B857B",
    fontSize: 12,
    lineHeight: 20,
    textAlign: "center",
  },
  emptyAction: { minHeight: 44, justifyContent: "center" },
  link: { fontSize: 12, color: "#41674D" },
  footer: { gap: 23, marginTop: 20 },
  history: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: "#E0E8DD",
  },
  payment: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 9,
    paddingVertical: 14,
  },
  paymentBorder: { borderTopWidth: 1, borderTopColor: "#EDF1E8" },
  paymentIcon: {
    width: 29,
    height: 29,
    borderRadius: 10,
    backgroundColor: "#EDF3E9",
    alignItems: "center",
    justifyContent: "center",
  },
  paymentName: { fontSize: 11, lineHeight: 18 },
  date: { color: "#8D968B", fontSize: 10 },
  paymentAmount: { color: "#41674D", fontSize: 12, flexShrink: 1 },
  note: { color: "#8D968B", fontSize: 10, lineHeight: 17 },
});
