import { SignupField } from "@/components/auth/SignupField";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { monthLabel, shiftMonth } from "@/features/dashboard/calculations";
import { parseCurrency } from "@/lib/currency";
import { validationMessage } from "@/lib/validation";
import { useDashboardStore } from "@/store/dashboardStore";
import type { Room } from "@/types/room";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export function ContributionForm({
  room,
  period,
  initialMemberId,
  onSaved,
}: {
  room: Room;
  period: string;
  initialMemberId?: string;
  onSaved: () => void;
}) {
  const [memberId, setMemberId] = useState(
    initialMemberId ?? room.members[0].id,
  );
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  return (
    <View style={styles.form}>
      <BrandText style={styles.description}>
        Record money already received for {monthLabel(period)}. This is a room
        contribution, separate from a payment between two people.
      </BrandText>
      <BrandText weight="semibold" style={styles.label}>
        WHO CONTRIBUTED?
      </BrandText>
      <View style={styles.members}>
        {room.members.map((member, index) => (
          <Pressable
            key={member.id}
            onPress={() => setMemberId(member.id)}
            accessibilityRole="button"
            accessibilityState={{ selected: memberId === member.id }}
            style={[styles.member, member.id === memberId && styles.selected]}
          >
            <Avatar name={member.name} index={index} size={25} />
            <BrandText style={styles.memberName}>{member.name}</BrandText>
          </Pressable>
        ))}
      </View>
      <SignupField
        label={`AMOUNT RECEIVED (${room.currency})`}
        icon="wallet"
        keyboardType="decimal-pad"
        placeholder="0.00"
        value={amount}
        onChangeText={setAmount}
        error={error}
      />
      <BrandButton
        title="Record contribution"
        onPress={() => {
          try {
            useDashboardStore.getState().addContribution({
              roomId: room.id,
              memberId,
              period,
              amount: parseCurrency(amount),
            });
            onSaved();
          } catch (cause) {
            setError(validationMessage(cause));
          }
        }}
      />
    </View>
  );
}

export function BudgetForm({
  room,
  period,
  initialBudget,
  onSaved,
}: {
  room: Room;
  period: string;
  initialBudget: number | null;
  onSaved: () => void;
}) {
  const [amount, setAmount] = useState(
    initialBudget === null ? "" : (initialBudget / 100).toFixed(2),
  );
  const [error, setError] = useState("");
  return (
    <View style={styles.form}>
      <BrandText style={styles.description}>
        What might the room spend in {monthLabel(shiftMonth(period, 1))}? We’ll
        subtract the selected month’s remaining balance, or add its shortfall,
        then divide the estimate between the current members.
      </BrandText>
      <SignupField
        label={`ESTIMATED ROOM BUDGET (${room.currency})`}
        icon="calendar"
        keyboardType="decimal-pad"
        placeholder="0.00"
        value={amount}
        onChangeText={setAmount}
        error={error}
      />
      <BrandText style={styles.description}>
        Saving sets next month’s budget and splits its collection target between
        the current roommates after carry-forward. It does not add an expense or
        record a payment.
      </BrandText>
      <BrandButton
        title="Save estimate"
        onPress={() => {
          try {
            useDashboardStore.getState().setMonthlyBudget({
              roomId: room.id,
              period: shiftMonth(period, 1),
              amount: parseCurrency(amount),
              memberIds: room.members.map((member) => member.id),
            });
            onSaved();
          } catch (cause) {
            setError(validationMessage(cause));
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  form: { gap: 19 },
  description: { fontSize: 12, lineHeight: 21, color: colors.muted },
  label: { fontSize: 9, letterSpacing: 1.3, color: colors.muted },
  members: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  member: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    padding: 8,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 13,
    backgroundColor: colors.card,
  },
  selected: { borderColor: colors.orange, backgroundColor: colors.orangeLight },
  memberName: { fontSize: 12 },
});
