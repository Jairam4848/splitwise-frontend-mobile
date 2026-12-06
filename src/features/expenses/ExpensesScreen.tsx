import { useMemo, useState } from "react";
import { FlatList, Keyboard, Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import type { Category } from "@/constants/categories";
import { monthKey } from "@/features/dashboard/calculations";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { useExpenseStore } from "@/store/expenseStore";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";
import { AddExpenseSheet } from "./components/AddExpenseSheet";
import { ExpenseDetailsSheet } from "./components/ExpenseDetailsSheet";
import { ExpenseHistoryItem } from "./components/ExpenseHistoryItem";
import { ExpenseOverview } from "./components/ExpenseOverview";
import { expenseHistory } from "./history";
import { PendingReimbursements } from "@/features/reimbursements/PendingReimbursements";

export function ExpensesScreen() {
  const room = useRoom();
  return room ? <RoomExpenses key={room.id} room={room} /> : <RoomNotFound />;
}

function RoomExpenses({ room }: { room: Room }) {
  const allExpenses = useExpenseStore((state) => state.expenses);
  const [period, setPeriod] = useState(() => monthKey());
  const [category, setCategory] = useState<Category | "all">("all");
  const [query, setQuery] = useState("");
  const [expenseOpen, setExpenseOpen] = useState(false);
  const [selected, setSelected] = useState<Expense | null>(null);
  const history = useMemo(
    () => expenseHistory(room, allExpenses, period, category, query),
    [room, allExpenses, period, category, query],
  );
  const filtered = category !== "all" || query.trim().length > 0;

  function addExpense() {
    Keyboard.dismiss();
    setExpenseOpen(true);
  }

  return (
    <SafeAreaView style={styles.root} edges={["left", "right"]}>
      <FlatList
        style={styles.list}
        data={history.expenses}
        keyExtractor={(expense) => expense.id}
        extraData={room}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <PendingReimbursements room={room} onSelect={setSelected} />
            <ExpenseOverview
              room={room}
              period={period}
              category={category}
              query={query}
              total={history.total}
              count={history.count}
              topCategory={history.topCategory}
              visibleCount={history.expenses.length}
              onPeriod={setPeriod}
              onCategory={setCategory}
              onQuery={setQuery}
              onAdd={addExpense}
            />
          </View>
        }
        renderItem={({ item }) => (
          <ExpenseHistoryItem
            expense={item}
            room={room}
            onPress={() => {
              Keyboard.dismiss();
              setSelected(item);
            }}
          />
        )}
        ListEmptyComponent={
          <View style={styles.empty}>
            <View style={styles.emptyIcon}>
              <BrandIcon
                name={filtered ? "receipt" : "basket"}
                size={27}
                color="#8A6DB5"
              />
            </View>
            <BrandText weight="semibold" style={styles.emptyTitle}>
              {filtered
                ? "No matching expenses"
                : "No expenses for this period"}
            </BrandText>
            <BrandText style={styles.emptyDescription}>
              {filtered
                ? "Try a different search or clear your filters."
                : "Record a shared purchase or choose a different period."}
            </BrandText>
            <Pressable
              accessibilityRole="button"
              style={styles.emptyAction}
              onPress={
                filtered
                  ? () => {
                      setQuery("");
                      setCategory("all");
                    }
                  : addExpense
              }
            >
              <BrandText weight="semibold" style={styles.emptyActionText}>
                {filtered ? "Clear filters" : "Add the first expense"}
              </BrandText>
            </Pressable>
          </View>
        }
      />
      <AddExpenseSheet
        room={room}
        visible={expenseOpen}
        onClose={() => setExpenseOpen(false)}
        onSaved={() => {
          setPeriod(monthKey());
          setCategory("all");
          setQuery("");
        }}
      />
      {selected ? (
        <ExpenseDetailsSheet
          expense={selected}
          room={room}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F8F5FA" },
  list: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 18,
    paddingTop: 20,
    paddingBottom: 25,
  },
  empty: {
    padding: 25,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ECE6F0",
    alignItems: "center",
    gap: 12,
  },
  emptyIcon: {
    width: 58,
    height: 58,
    backgroundColor: "#F2ECF8",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyTitle: { fontSize: 15, textAlign: "center" },
  emptyDescription: {
    fontSize: 12,
    lineHeight: 20,
    color: "#8B7F96",
    textAlign: "center",
  },
  emptyAction: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  emptyActionText: { fontSize: 12, color: "#7155A7" },
});
