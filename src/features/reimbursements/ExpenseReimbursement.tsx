import { useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { BrandButton } from "@/components/brand/BrandButton";
import { SignupField } from "@/components/auth/SignupField";
import { formatCurrency, parseCurrency } from "@/lib/currency";
import { reimbursementRemaining } from "@/lib/roomFund";
import { validationMessage } from "@/lib/validation";
import { useExpenseStore } from "@/store/expenseStore";
import { useAuthStore } from "@/store/authStore";
import { useToastStore } from "@/store/toastStore";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";

export function ExpenseReimbursement({
  expense,
  room,
}: {
  expense: Expense;
  room: Room;
}) {
  const records = useExpenseStore((state) => state.reimbursements);
  const user = useAuthStore((state) => state.user);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string>();
  const saved = useRef(false);
  const canManage =
    !user || user.id === (room.maintainerId ?? room.members[0]?.id);
  const remaining = reimbursementRemaining(expense, records);
  const history = records.filter(
    (item) => item.roomId === room.id && item.expenseId === expense.id,
  );
  const payer =
    room.members.find((member) => member.id === expense.paidBy)?.name ??
    "Roommate";
  if (expense.fundingSource !== "member")
    return (
      <BrandText style={styles.hint}>
        {expense.fundingSource === "room-fund"
          ? "Paid from the room fund. No reimbursement is due."
          : "Legacy shared purchase: direct repayments are tracked in Settle."}
      </BrandText>
    );
  return (
    <View style={styles.card}>
      <BrandText weight="semibold" style={styles.title}>
        {remaining > 0 ? `Room owes ${payer}` : `${payer} has been reimbursed`}
      </BrandText>
      <BrandText weight="displaySemibold" style={styles.amount}>
        {formatCurrency(remaining, room.currency)}
      </BrandText>
      <BrandText style={styles.hint}>
        Paid personally. The original bill is already included in expenses.
        Reimbursements do not change monthly contribution totals.
      </BrandText>
      {remaining > 0 && canManage ? (
        <>
          <SignupField
            label={`AMOUNT RETURNED (${room.currency})`}
            icon="wallet"
            placeholder={(remaining / 100).toFixed(2)}
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={(value) => {
              setAmount(value);
              setError(undefined);
              saved.current = false;
            }}
            error={error}
          />
          <BrandText style={styles.hint}>
            Record only money already returned from the room fund. Partial
            reimbursements are supported. This records a payment; it does not
            send money.
          </BrandText>
          <BrandButton
            title="Record reimbursement"
            onPress={() => {
              if (saved.current) return;
              try {
                saved.current = true;
                useExpenseStore
                  .getState()
                  .recordReimbursement({
                    roomId: room.id,
                    expenseId: expense.id,
                    amount: parseCurrency(amount),
                  });
                setAmount("");
                setError(undefined);
                useToastStore
                  .getState()
                  .show("Reimbursement recorded. Expense counted only once.");
              } catch (cause) {
                saved.current = false;
                setError(validationMessage(cause));
              }
            }}
          />
        </>
      ) : remaining > 0 ? (
        <BrandText style={styles.hint}>
          Ask the room maintainer to record the reimbursement after paying you.
        </BrandText>
      ) : null}
      {history.map((item) => (
        <View key={item.id} style={styles.record}>
          <BrandText style={styles.hint}>
            {new Date(item.createdAt).toLocaleDateString("en-IN")} · Recorded by{" "}
            {room.members.find((member) => member.id === item.recordedBy)
              ?.name ?? "Maintainer"}
          </BrandText>
          <BrandText weight="medium" style={styles.title}>
            {formatCurrency(item.amount, room.currency)} returned
          </BrandText>
        </View>
      ))}
    </View>
  );
}
const styles = StyleSheet.create({
  card: { backgroundColor: "#F0EBF5", borderRadius: 16, padding: 13, gap: 12 },
  title: { fontSize: 13, color: "#655173" },
  amount: { fontSize: 26, color: "#655173" },
  hint: { fontSize: 11, lineHeight: 18, color: "#8B8092" },
  record: {
    borderTopWidth: 1,
    borderTopColor: "#DFD2E9",
    paddingTop: 10,
    gap: 5,
  },
});
