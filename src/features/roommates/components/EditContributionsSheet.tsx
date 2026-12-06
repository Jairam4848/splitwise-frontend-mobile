import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SignupField } from "@/components/auth/SignupField";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandText } from "@/components/brand/BrandText";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { monthLabel } from "@/features/dashboard/calculations";
import { formatCurrency, parseCurrency } from "@/lib/currency";
import { validationMessage } from "@/lib/validation";
import { useDashboardStore } from "@/store/dashboardStore";
import { useToastStore } from "@/store/toastStore";
import type { Room } from "@/types/room";

export function EditContributionsSheet({
  room,
  memberId,
  period,
  onClose,
}: {
  room: Room;
  memberId: string;
  period: string;
  onClose: () => void;
}) {
  const contributions = useDashboardStore((state) => state.contributions);
  const records = contributions.filter(
    (item) =>
      item.roomId === room.id &&
      item.memberId === memberId &&
      item.period === period,
  );
  const [selectedId, setSelectedId] = useState(records[0]?.id);
  const [amount, setAmount] = useState(
    records[0] ? (records[0].amount / 100).toFixed(2) : "",
  );
  const [error, setError] = useState<string>();
  const selected = records.find((item) => item.id === selectedId);
  return (
    <DashboardSheet title="Edit contributions" visible onClose={onClose}>
      <BrandText style={styles.description}>
        {room.members.find((member) => member.id === memberId)?.name} ·{" "}
        {monthLabel(period)}
      </BrandText>
      <BrandText style={styles.description}>
        Choose a recorded contribution to correct. Saving replaces that entry;
        it does not add another payment.
      </BrandText>
      {records.map((item, index) => (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          accessibilityState={{ selected: item.id === selectedId }}
          onPress={() => {
            setSelectedId(item.id);
            setAmount((item.amount / 100).toFixed(2));
            setError(undefined);
          }}
          style={[styles.record, item.id === selectedId && styles.selected]}
        >
          <View style={styles.copy}>
            <BrandText weight="medium" style={styles.label}>
              Contribution {index + 1}
            </BrandText>
            <BrandText style={styles.date}>
              {new Date(item.createdAt).toLocaleDateString("en-IN")}
            </BrandText>
          </View>
          <BrandText weight="semibold" style={styles.label}>
            {formatCurrency(item.amount, room.currency)}
          </BrandText>
        </Pressable>
      ))}
      {selected ? (
        <>
          <SignupField
            label={`CORRECT AMOUNT (${room.currency})`}
            icon="wallet"
            keyboardType="decimal-pad"
            value={amount}
            onChangeText={(value) => {
              setAmount(value);
              setError(undefined);
            }}
            error={error}
          />
          <BrandButton
            title="Save corrected amount"
            onPress={() => {
              try {
                useDashboardStore
                  .getState()
                  .updateContribution(
                    room.id,
                    selected.id,
                    parseCurrency(amount),
                  );
                useToastStore
                  .getState()
                  .show(
                    "Contribution updated. Covered and pending totals recalculated.",
                  );
                onClose();
              } catch (cause) {
                setError(validationMessage(cause));
              }
            }}
          />
        </>
      ) : (
        <BrandText style={styles.description}>
          No recorded contributions for this member in this month.
        </BrandText>
      )}
    </DashboardSheet>
  );
}

const styles = StyleSheet.create({
  description: { fontSize: 12, lineHeight: 19, color: "#8B8092" },
  record: {
    minHeight: 58,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: "#E9E2ED",
    backgroundColor: "#FFFDFA",
    borderRadius: 12,
    padding: 12,
  },
  selected: { borderColor: "#9B7EAD", backgroundColor: "#F0EBF5" },
  copy: { flex: 1, gap: 4 },
  label: { fontSize: 12 },
  date: { fontSize: 10, color: "#8B8092" },
});
