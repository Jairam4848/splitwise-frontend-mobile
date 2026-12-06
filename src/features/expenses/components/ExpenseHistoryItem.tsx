import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { categoryLabels } from "@/features/dashboard/calculations";
import { formatCurrency } from "@/lib/currency";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";
import { Pressable, StyleSheet, View } from "react-native";

export function ExpenseHistoryItem({
  expense,
  room,
  onPress,
}: {
  expense: Expense;
  room: Room;
  onPress: () => void;
}) {
  const payer =
    room.members.find((member) => member.id === expense.paidBy)?.name ??
    "Roommate";
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`View ${expense.description}, ${formatCurrency(expense.amount, room.currency)}, paid by ${payer}`}
      onPress={onPress}
      style={({ pressed }) => [styles.row, pressed && { opacity: 0.65 }]}
    >
      <View style={styles.icon}>
        <BrandIcon
          name={
            expense.category === "rent"
              ? "home"
              : expense.category === "food" || expense.category === "groceries"
                ? "basket"
                : "receipt"
          }
          size={20}
          color="#8063AE"
        />
      </View>
      <View style={styles.copy}>
        <BrandText weight="semibold" style={styles.title} numberOfLines={2}>
          {expense.description}
        </BrandText>
        <BrandText style={styles.detail}>
          Paid by {payer} · {categoryLabels[expense.category]}
        </BrandText>
        <BrandText style={styles.date}>
          {expense.fundingSource === "member"
            ? "Paid personally · "
            : expense.fundingSource === "room-fund"
              ? "Room fund · "
              : ""}
          {new Date(expense.createdAt).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
          })}
        </BrandText>
      </View>
      <View style={styles.trailing}>
        <BrandText weight="semibold" style={styles.amount}>
          {formatCurrency(expense.amount, room.currency)}
        </BrandText>
        <BrandText style={styles.date}>
          {expense.splitBetween.length} sharing
        </BrandText>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 11,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ECE6F0",
    marginBottom: 10,
  },
  icon: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#F0EAF7",
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, minWidth: 90 },
  title: { fontSize: 13, lineHeight: 19 },
  detail: { color: "#82778D", fontSize: 10, lineHeight: 16 },
  date: { fontSize: 10, color: "#9A91A2" },
  trailing: { alignItems: "flex-end", gap: 6, flexShrink: 1 },
  amount: { fontSize: 13 },
});
