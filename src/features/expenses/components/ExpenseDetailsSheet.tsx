import { StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { categoryLabels } from "@/features/dashboard/calculations";
import { splitAmount } from "@/lib/calculations";
import { formatCurrency } from "@/lib/currency";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";
import { ExpenseReimbursement } from "@/features/reimbursements/ExpenseReimbursement";

export function ExpenseDetailsSheet({
  expense,
  room,
  onClose,
}: {
  expense: Expense;
  room: Room;
  onClose: () => void;
}) {
  const shares = splitAmount(expense.amount, expense.splitBetween);
  return (
    <DashboardSheet title="Expense details" visible onClose={onClose}>
      <BrandText weight="displaySemibold" style={styles.title}>
        {expense.description}
      </BrandText>
      <BrandText weight="displaySemibold" style={styles.total}>
        {formatCurrency(expense.amount, room.currency)}
      </BrandText>
      <BrandText style={styles.detail}>
        {categoryLabels[expense.category]} ·{" "}
        {new Date(expense.createdAt).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })}
      </BrandText>
      <BrandText style={styles.detail}>
        Paid by{" "}
        {room.members.find((member) => member.id === expense.paidBy)?.name ??
          "Roommate"}
      </BrandText>
      <BrandText weight="semibold">Split breakdown</BrandText>
      <ExpenseReimbursement key={expense.id} expense={expense} room={room} />
      {expense.splitBetween.map((id, index) => {
        const member = room.members.find((item) => item.id === id);
        return (
          <View key={id} style={styles.row}>
            <Avatar name={member?.name ?? "Roommate"} index={index} size={32} />
            <BrandText style={styles.name}>
              {member?.name ?? "Roommate"}
            </BrandText>
            <BrandText weight="semibold" style={styles.share}>
              {formatCurrency(shares[id], room.currency)}
            </BrandText>
          </View>
        );
      })}
    </DashboardSheet>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 24 },
  total: { fontSize: 33, color: "#644BA9" },
  detail: { fontSize: 12, lineHeight: 20, color: "#82778D" },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    alignItems: "center",
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#E8E1EF",
  },
  name: { flex: 1, fontSize: 12, minWidth: 80 },
  share: { fontSize: 13 },
});
