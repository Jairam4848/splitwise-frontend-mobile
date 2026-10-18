import { useState } from "react";
import { Text } from "react-native";
import { Button } from "@/components/Button";
import { Choice } from "@/components/Choice";
import { EmptyState } from "@/components/EmptyState";
import { Input } from "@/components/Input";
import { PaymentCard } from "@/components/PaymentCard";
import { Screen } from "@/components/Screen";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { parseCurrency } from "@/lib/currency";
import { validationMessage } from "@/lib/validation";
import { useExpenseStore } from "@/store/expenseStore";
import type { Room } from "@/types/room";

export function PaymentsScreen() {
  const room = useRoom();
  return room ? <PaymentForm key={room.id} room={room} /> : <RoomNotFound />;
}

function PaymentForm({ room }: { room: Room }) {
  const allPayments = useExpenseStore((state) => state.payments);
  const addPayment = useExpenseStore((state) => state.addPayment);
  const payments = allPayments.filter((payment) => payment.roomId === room.id);
  const [from, setFrom] = useState(room.members[0].id);
  const [to, setTo] = useState(room.members[1]?.id ?? "");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const options = room.members.map((member) => ({
    value: member.id,
    label: member.name,
  }));

  return (
    <Screen title="Payments">
      <Text>Record a payment already made between members.</Text>
      {room.members.length < 2 ? (
        <EmptyState
          title="Add another member"
          description="Payments need at least two room members."
        />
      ) : (
        <>
          <Choice
            label="From"
            value={from}
            options={options}
            onChange={setFrom}
          />
          <Choice label="To" value={to} options={options} onChange={setTo} />
          <Input
            label={`Amount (${room.currency})`}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
          />
          {error ? <Text accessibilityRole="alert">{error}</Text> : null}
          <Button
            title="Record payment"
            onPress={() => {
              try {
                addPayment({
                  roomId: room.id,
                  fromMemberId: from,
                  toMemberId: to,
                  amount: parseCurrency(amount),
                });
                setAmount("");
                setError("");
              } catch (cause) {
                setError(validationMessage(cause));
              }
            }}
          />
        </>
      )}
      {payments.length ? (
        payments.map((payment) => (
          <PaymentCard key={payment.id} payment={payment} room={room} />
        ))
      ) : (
        <EmptyState title="No payments recorded" />
      )}
    </Screen>
  );
}
