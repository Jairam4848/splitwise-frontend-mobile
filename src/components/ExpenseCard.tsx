import { Text } from "react-native";
import { Card } from "@/components/Card";
import { formatCurrency } from "@/lib/currency";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";

export function ExpenseCard({
  expense,
  room,
}: {
  expense: Expense;
  room: Room;
}) {
  const payer = room.members.find((member) => member.id === expense.paidBy);
  return (
    <Card>
      <Text style={{ fontWeight: "600", color: "#173b32" }}>
        {expense.description}
      </Text>
      <Text>
        {formatCurrency(expense.amount, room.currency)} · {expense.category}
      </Text>
      <Text>
        Paid by {payer?.name ?? "Unknown member"} · Split between{" "}
        {expense.splitBetween.length}
      </Text>
    </Card>
  );
}
