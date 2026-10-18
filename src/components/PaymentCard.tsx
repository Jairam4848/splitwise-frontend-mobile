import { Text } from "react-native";
import { Card } from "@/components/Card";
import { formatCurrency } from "@/lib/currency";
import type { Payment } from "@/types/payment";
import type { Room } from "@/types/room";

export function PaymentCard({
  payment,
  room,
}: {
  payment: Payment;
  room: Room;
}) {
  const name = (id: string) =>
    room.members.find((member) => member.id === id)?.name ?? "Unknown member";
  return (
    <Card>
      <Text>
        {name(payment.fromMemberId)} paid {name(payment.toMemberId)}
      </Text>
      <Text style={{ fontWeight: "600", color: "#087f70" }}>
        {formatCurrency(payment.amount, room.currency)}
      </Text>
    </Card>
  );
}
