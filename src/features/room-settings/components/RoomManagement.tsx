import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { BrandButton } from "@/components/brand/BrandButton";
import { SignupField } from "@/components/auth/SignupField";
import {
  dashboardSummary,
  monthKey,
  monthLabel,
  shiftMonth,
} from "@/features/dashboard/calculations";
import { formatCurrency, parseCurrency } from "@/lib/currency";
import { validationMessage } from "@/lib/validation";
import { useRoomStore } from "@/store/roomStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useExpenseStore } from "@/store/expenseStore";
import { useToastStore } from "@/store/toastStore";
import { useAuthStore } from "@/store/authStore";
import type { Room } from "@/types/room";

export function RoomManagement({ room }: { room: Room }) {
  const [period, setPeriod] = useState(() => monthKey());
  const user = useAuthStore((state) => state.user);
  const maintainerId = room.maintainerId ?? room.members[0]?.id;
  const canManage = !user || user.id === maintainerId;
  return (
    <View style={styles.card}>
      <BrandText weight="semibold" style={styles.title}>
        Room maintainer
      </BrandText>
      <BrandText style={styles.hint}>
        The creator starts as maintainer. Choose another roommate to hand over
        monthly planning.
      </BrandText>
      <View style={styles.members}>
        {room.members.map((member) => (
          <Pressable
            key={member.id}
            accessibilityRole="radio"
            accessibilityState={{
              selected: member.id === maintainerId,
              disabled: !canManage,
            }}
            disabled={!canManage}
            onPress={() => {
              try {
                useRoomStore.getState().setMaintainer(room.id, member.id);
                useToastStore
                  .getState()
                  .show(`${member.name} is now the room maintainer`);
              } catch (cause) {
                useToastStore
                  .getState()
                  .show(validationMessage(cause), "error");
              }
            }}
            style={[
              styles.member,
              member.id === maintainerId && styles.selected,
            ]}
          >
            <BrandText style={styles.memberText}>
              {member.name}
              {member.id === maintainerId ? " · Maintainer" : ""}
            </BrandText>
          </Pressable>
        ))}
      </View>
      {!user ? (
        <BrandText style={styles.hint}>
          Local preview: maintainer controls are available on this device.
        </BrandText>
      ) : null}
      {!canManage ? (
        <BrandText style={styles.hint}>
          The room maintainer manages budgets and role changes.
        </BrandText>
      ) : null}
      <View style={styles.period}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Previous budget month"
          style={styles.arrow}
          onPress={() => setPeriod(shiftMonth(period, -1))}
        >
          <BrandText>‹</BrandText>
        </Pressable>
        <BrandText weight="medium" style={styles.title}>
          {monthLabel(period)}
        </BrandText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Next budget month"
          style={styles.arrow}
          onPress={() => setPeriod(shiftMonth(period, 1))}
        >
          <BrandText>›</BrandText>
        </Pressable>
      </View>
      <MonthlyBudgetEditor
        key={`${room.id}-${period}`}
        room={room}
        period={period}
        canManage={canManage}
      />
    </View>
  );
}

function MonthlyBudgetEditor({
  room,
  period,
  canManage,
}: {
  room: Room;
  period: string;
  canManage: boolean;
}) {
  const budgets = useDashboardStore((state) => state.monthlyBudgets);
  const contributions = useDashboardStore((state) => state.contributions);
  const expenses = useExpenseStore((state) => state.expenses);
  const reimbursements = useExpenseStore((state) => state.reimbursements);
  const budget = budgets.find(
    (item) => item.roomId === room.id && item.period === period,
  );
  const [amount, setAmount] = useState(
    budget ? (budget.amount / 100).toFixed(2) : "",
  );
  const [error, setError] = useState<string>();
  const summary = dashboardSummary(
    room,
    expenses,
    contributions,
    period,
    undefined,
    budgets,
    reimbursements,
  );
  const money = (value: number) => formatCurrency(value, room.currency);
  return (
    <>
      <SignupField
        label={`EXPECTED MONTHLY SPENDING (${room.currency})`}
        icon="calendar"
        placeholder="e.g. 36000"
        keyboardType="decimal-pad"
        value={amount}
        editable={canManage}
        onChangeText={(value) => {
          setAmount(value);
          setError(undefined);
        }}
        error={error}
      />
      <BrandText style={styles.hint}>
        Include rent, electricity, groceries, EMI and other expected bills.
        Saving divides the collection target equally between the current{" "}
        {room.members.length} roommates.
      </BrandText>
      <View style={styles.totals}>
        <BrandText style={styles.line}>
          Room cash: {money(summary.cashBalance)}
        </BrandText>
        <BrandText style={styles.line}>
          Owed to members: {money(summary.reimbursementDue)}
        </BrandText>
        <BrandText style={styles.line}>
          Opening balance: {money(summary.openingBalance)}
        </BrandText>
        <BrandText style={styles.line}>
          Actual spending: {money(summary.spent)}
        </BrandText>
        <BrandText style={styles.line}>
          Collected: {money(summary.collected)}
        </BrandText>
        <BrandText weight="semibold" style={styles.line}>
          Balance carried forward: {money(summary.balance)}
        </BrandText>
        {summary.collectionTarget !== null ? (
          <>
            <BrandText style={styles.line}>
              Collection target: {money(summary.collectionTarget)}
            </BrandText>
            {summary.members
              .filter((member) => summary.targetMemberIds.includes(member.id))
              .map((member) => (
                <BrandText key={member.id} style={styles.hint}>
                  {member.name}: {money(member.required)} · Pending{" "}
                  {money(Math.max(0, member.remaining))}
                </BrandText>
              ))}
          </>
        ) : (
          <BrandText style={styles.hint}>
            Set a budget to track fixed monthly contributions.
          </BrandText>
        )}
      </View>
      {canManage ? (
        <BrandButton
          title={budget ? "Update monthly budget" : "Set monthly budget"}
          onPress={() => {
            try {
              useDashboardStore.getState().setMonthlyBudget({
                roomId: room.id,
                period,
                amount: parseCurrency(amount),
                memberIds: room.members.map((member) => member.id),
              });
              setError(undefined);
              useToastStore
                .getState()
                .show(
                  "Monthly target saved. Member contributions recalculated.",
                );
            } catch (cause) {
              setError(validationMessage(cause));
            }
          }}
        />
      ) : null}
      <BrandText style={styles.hint}>
        Positive opening balances reduce collection; shortfalls increase it.
        Pending contributions are not treated as cash. A saved month keeps its
        member split until you update that budget.
      </BrandText>
    </>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 14,
    gap: 13,
    backgroundColor: "#FFFDFA",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E9E0ED",
  },
  title: { fontSize: 14 },
  hint: { fontSize: 11, lineHeight: 18, color: "#8B8092" },
  members: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  member: {
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: "center",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E9E0ED",
  },
  selected: { backgroundColor: "#EDE5F3", borderColor: "#9B7EAD" },
  memberText: { fontSize: 11, color: "#76648D" },
  period: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  arrow: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#F0EBF5",
    borderRadius: 12,
  },
  totals: { backgroundColor: "#F4EFF8", padding: 12, borderRadius: 12, gap: 7 },
  line: { fontSize: 12, lineHeight: 18, color: "#655173" },
});
