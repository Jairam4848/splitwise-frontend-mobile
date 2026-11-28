import { useRef, useState } from "react";
import { Keyboard, Pressable, StyleSheet, View } from "react-native";
import { SignupField } from "@/components/auth/SignupField";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { formatCurrency, parseCurrency } from "@/lib/currency";
import { validationMessage } from "@/lib/validation";
import { useToastStore } from "@/store/toastStore";
import type { Settlement } from "@/types/payment";
import type { Room } from "@/types/room";
import { recordSettlementPayment } from "../recordPayment";

export function RecordSettlementSheet({
  room,
  settlement,
  onClose,
}: {
  room: Room;
  settlement: Settlement;
  onClose: () => void;
}) {
  const [amount, setAmount] = useState((settlement.amount / 100).toFixed(2));
  const [error, setError] = useState("");
  const recorded = useRef(false);
  const from = room.members.find(
    (member) => member.id === settlement.fromMemberId,
  );
  const to = room.members.find((member) => member.id === settlement.toMemberId);
  function close() {
    Keyboard.dismiss();
    onClose();
  }
  function save() {
    if (recorded.current) return;
    recorded.current = true;
    try {
      recordSettlementPayment(room.id, settlement, amount);
      close();
      useToastStore
        .getState()
        .show("Payment recorded. Room balances are updated.");
    } catch (cause) {
      recorded.current = false;
      setError(validationMessage(cause));
    }
  }
  return (
    <DashboardSheet title="Record a payment" visible onClose={close}>
      <View style={styles.people}>
        <View style={styles.person}>
          <Avatar name={from?.name ?? "Roommate"} size={43} />
          <BrandText weight="semibold" style={styles.name}>
            {from?.name}
          </BrandText>
          <BrandText style={styles.muted}>Paid by</BrandText>
        </View>
        <BrandIcon name="arrow" size={24} color="#4D735C" />
        <View style={styles.person}>
          <Avatar name={to?.name ?? "Roommate"} index={1} size={43} />
          <BrandText weight="semibold" style={styles.name}>
            {to?.name}
          </BrandText>
          <BrandText style={styles.muted}>Received by</BrandText>
        </View>
      </View>
      <BrandText style={styles.notice}>
        Record a transfer you have already completed. No money is sent from this
        app.
      </BrandText>
      <SignupField
        label={`AMOUNT PAID · ${room.currency}`}
        icon="wallet"
        value={amount}
        keyboardType="decimal-pad"
        onChangeText={(value) => {
          setAmount(value);
          try {
            parseCurrency(value);
            setError("");
          } catch (cause) {
            setError(validationMessage(cause));
          }
        }}
        error={error}
        maxLength={18}
        returnKeyType="done"
        onSubmitEditing={save}
      />
      <BrandText style={styles.muted}>
        Suggested: {formatCurrency(settlement.amount, room.currency)}. You can
        record a partial payment.
      </BrandText>
      <Pressable
        accessibilityRole="button"
        onPress={save}
        style={({ pressed }) => [styles.save, pressed && { opacity: 0.7 }]}
      >
        <BrandIcon name="check" size={18} color="#FFFFFF" />
        <BrandText weight="semibold" style={styles.saveText}>
          Record completed payment
        </BrandText>
      </Pressable>
    </DashboardSheet>
  );
}

const styles = StyleSheet.create({
  people: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 10,
    paddingVertical: 10,
  },
  person: { flex: 1, alignItems: "center", gap: 7 },
  name: { fontSize: 13, textAlign: "center" },
  muted: { color: "#778178", fontSize: 11, lineHeight: 18 },
  notice: {
    color: "#49674A",
    backgroundColor: "#E9F0E6",
    borderRadius: 14,
    padding: 14,
    fontSize: 12,
    lineHeight: 20,
  },
  save: {
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: "#3D6A53",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  saveText: { fontSize: 13, color: "#FFFFFF" },
});
