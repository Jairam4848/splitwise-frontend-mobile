import { calculateBalances } from "@/lib/calculations";
import { parseCurrency } from "@/lib/currency";
import { createPaymentSchema } from "@/lib/validation";
import { useExpenseStore } from "@/store/expenseStore";
import { useRoomStore } from "@/store/roomStore";
import type { Settlement } from "@/types/payment";

export function recordSettlementPayment(
  roomId: string,
  settlement: Settlement,
  amountText: string,
) {
  const room = useRoomStore.getState().rooms.find((item) => item.id === roomId);
  if (!room) throw new Error("This room is no longer available.");
  const input = createPaymentSchema.parse({
    roomId,
    fromMemberId: settlement.fromMemberId,
    toMemberId: settlement.toMemberId,
    amount: parseCurrency(amountText),
  });
  const state = useExpenseStore.getState();
  const balances = calculateBalances(
    room.members,
    state.expenses.filter((item) => item.roomId === roomId),
    state.payments.filter((item) => item.roomId === roomId),
  );
  const maximum = Math.min(
    Math.max(0, -(balances[input.fromMemberId] ?? 0)),
    Math.max(0, balances[input.toMemberId] ?? 0),
  );
  if (!maximum)
    throw new Error(
      "These balances have changed. Close this sheet to see the latest suggestions.",
    );
  if (input.amount > maximum)
    throw new Error(
      "This amount exceeds the remaining balance. Enter a smaller amount or check the latest suggestions.",
    );
  return state.addPayment(input);
}
