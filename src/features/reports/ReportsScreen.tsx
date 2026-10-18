import { Text } from "react-native";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Screen } from "@/components/Screen";
import { CATEGORIES } from "@/constants/categories";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { formatCurrency } from "@/lib/currency";
import { useExpenseStore } from "@/store/expenseStore";

export function ReportsScreen() {
  const room = useRoom();
  const allExpenses = useExpenseStore((state) => state.expenses);
  if (!room) return <RoomNotFound />;
  const expenses = allExpenses.filter((expense) => expense.roomId === room.id);
  const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  return (
    <Screen title="Reports">
      <Card>
        <Text>Total spent</Text>
        <Text style={{ fontSize: 24, fontWeight: "700" }}>
          {formatCurrency(total, room.currency)}
        </Text>
        <Text>{expenses.length} expenses</Text>
      </Card>
      {expenses.length ? (
        CATEGORIES.map((category) => {
          const amount = expenses
            .filter((expense) => expense.category === category)
            .reduce((sum, expense) => sum + expense.amount, 0);
          return amount ? (
            <Card key={category}>
              <Text>{category}</Text>
              <Text>{formatCurrency(amount, room.currency)}</Text>
            </Card>
          ) : null;
        })
      ) : (
        <EmptyState
          title="No spending to report"
          description="Add an expense to see totals by category."
        />
      )}
    </Screen>
  );
}
