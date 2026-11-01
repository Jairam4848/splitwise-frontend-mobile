import { BrandButton } from "@/components/brand/BrandButton";
import { BrandText } from "@/components/brand/BrandText";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { Surface } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { monthLabel } from "@/features/dashboard/calculations";
import { ExpenseForm } from "@/features/expenses/components/ExpenseForm";
import { formatCurrency } from "@/lib/currency";
import type { ScheduledBill } from "@/schemas/dashboard";
import type { Room } from "@/types/room";
import { router } from "expo-router";
import { useState } from "react";
import { Keyboard, StyleSheet } from "react-native";

export function HeaderBillsSheet({
  room,
  bills,
  period,
  onClose,
}: {
  room?: Room;
  bills: ScheduledBill[];
  period: string;
  onClose: () => void;
}) {
  const [addExpense, setAddExpense] = useState(false);
  function close() {
    Keyboard.dismiss();
    onClose();
  }
  return (
    <DashboardSheet
      visible
      title={addExpense ? "Add an expense" : "Bills on the horizon"}
      onClose={close}
    >
      {addExpense && room ? (
        <ExpenseForm room={room} showHeading={false} onSaved={close} />
      ) : room ? (
        <>
          <BrandText weight="semibold">
            {room.name} · {monthLabel(period)}
          </BrandText>
          <BrandText style={styles.description}>
            Planned amounts are estimates. They count as spending only when you
            record an actual expense.
          </BrandText>
          {bills.map((bill) => (
            <Surface key={bill.id}>
              <BrandText weight="semibold">{bill.title}</BrandText>
              <BrandText style={styles.description}>
                {formatCurrency(bill.amount, room.currency)} · Due{" "}
                {new Date(bill.dueAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                })}
              </BrandText>
            </Surface>
          ))}
          {!bills.length ? (
            <BrandText style={styles.description}>
              Nothing planned for this month.
            </BrandText>
          ) : null}
          <BrandButton
            title="Add an actual bill"
            onPress={() => setAddExpense(true)}
          />
        </>
      ) : (
        <>
          <BrandText style={styles.description}>
            Choose or create a room to see its planned bills.
          </BrandText>
          <BrandButton
            title="Your rooms"
            onPress={() => {
              close();
              router.navigate("/rooms");
            }}
          />
        </>
      )}
    </DashboardSheet>
  );
}

const styles = StyleSheet.create({
  description: { fontSize: 12, lineHeight: 21, color: colors.muted },
});
