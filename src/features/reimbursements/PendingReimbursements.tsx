import { Pressable, StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { formatCurrency } from "@/lib/currency";
import { reimbursementRemaining } from "@/lib/roomFund";
import { useExpenseStore } from "@/store/expenseStore";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";

export function PendingReimbursements({
  room,
  onSelect,
}: {
  room: Room;
  onSelect: (expense: Expense) => void;
}) {
  const expenses = useExpenseStore((state) => state.expenses);
  const records = useExpenseStore((state) => state.reimbursements);
  const pending = expenses.filter(
    (item) =>
      item.roomId === room.id && reimbursementRemaining(item, records) > 0,
  );
  if (!pending.length) return null;
  return (
    <View style={styles.card}>
      <BrandText weight="semibold" style={styles.title}>
        Room owes its members
      </BrandText>
      <BrandText style={styles.hint}>
        Unpaid personal purchases across all months. Open a bill to record money
        returned.
      </BrandText>
      {pending.map((expense) => (
        <Pressable
          key={expense.id}
          accessibilityRole="button"
          accessibilityLabel={`Reimburse ${expense.description}`}
          onPress={() => onSelect(expense)}
          style={({ pressed }) => [styles.row, pressed && { opacity: 0.65 }]}
        >
          <View style={styles.copy}>
            <BrandText weight="medium" style={styles.text}>
              {expense.description}
            </BrandText>
            <BrandText style={styles.hint}>
              {room.members.find((member) => member.id === expense.paidBy)
                ?.name ?? "Roommate"}{" "}
              · {new Date(expense.createdAt).toLocaleDateString("en-IN")}
            </BrandText>
          </View>
          <BrandText weight="semibold" style={styles.text}>
            {formatCurrency(
              reimbursementRemaining(expense, records),
              room.currency,
            )}{" "}
            ›
          </BrandText>
        </Pressable>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    padding: 13,
    borderWidth: 1,
    borderColor: "#DFD2E9",
    borderRadius: 17,
    backgroundColor: "#F0EBF5",
    gap: 9,
    marginBottom: 12,
  },
  title: { fontSize: 14, color: "#655173" },
  hint: { fontSize: 10, lineHeight: 17, color: "#8B8092" },
  row: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
    borderTopColor: "#DFD2E9",
  },
  copy: { flex: 1, gap: 3 },
  text: { fontSize: 12, color: "#655173" },
});
