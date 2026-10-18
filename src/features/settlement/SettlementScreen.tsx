import { Text } from "react-native";
import { BalanceCard } from "@/components/BalanceCard";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Screen } from "@/components/Screen";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { calculateBalances, calculateSettlements } from "@/lib/calculations";
import { formatCurrency } from "@/lib/currency";
import { useExpenseStore } from "@/store/expenseStore";

export function SettlementScreen() {
  const room = useRoom();
  const expenses = useExpenseStore((state) => state.expenses);
  const payments = useExpenseStore((state) => state.payments);
  if (!room) return <RoomNotFound />;
  const balances = calculateBalances(
    room.members,
    expenses.filter((item) => item.roomId === room.id),
    payments.filter((item) => item.roomId === room.id),
  );
  const settlements = calculateSettlements(balances);
  const name = (id: string) =>
    room.members.find((member) => member.id === id)?.name;
  return (
    <Screen title="Settle up">
      {room.members.map((member) => (
        <BalanceCard
          key={member.id}
          name={member.name}
          amount={balances[member.id]}
          currency={room.currency}
        />
      ))}
      <Text>
        Suggested transfers. Record completed transfers on the Payments screen.
      </Text>
      {settlements.length ? (
        settlements.map((item) => (
          <Card key={`${item.fromMemberId}-${item.toMemberId}`}>
            <Text>
              {name(item.fromMemberId)} pays {name(item.toMemberId)}{" "}
              {formatCurrency(item.amount, room.currency)}
            </Text>
          </Card>
        ))
      ) : (
        <EmptyState title="Everyone is settled up" />
      )}
    </Screen>
  );
}
