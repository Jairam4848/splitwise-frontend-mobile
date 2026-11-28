import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { formatCurrency } from "@/lib/currency";
import type { Settlement } from "@/types/payment";
import type { Room } from "@/types/room";

export function SettlementSuggestion({
  settlement,
  room,
  onRecord,
}: {
  settlement: Settlement;
  room: Room;
  onRecord: () => void;
}) {
  const from = room.members.find(
    (member) => member.id === settlement.fromMemberId,
  );
  const to = room.members.find((member) => member.id === settlement.toMemberId);
  return (
    <View style={styles.card}>
      <View style={styles.people}>
        <Avatar name={from?.name ?? "Roommate"} size={35} />
        <View style={styles.copy}>
          <BrandText weight="semibold" style={styles.name}>
            {from?.name}
          </BrandText>
          <View style={styles.receiver}>
            <BrandIcon name="arrow" size={13} color="#849284" />
            <BrandText style={styles.detail}>pays {to?.name}</BrandText>
          </View>
        </View>
        <BrandText weight="displaySemibold" style={styles.amount}>
          {formatCurrency(settlement.amount, room.currency)}
        </BrandText>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Record ${from?.name} paying ${to?.name}`}
        onPress={onRecord}
        style={({ pressed }) => [styles.action, pressed && { opacity: 0.65 }]}
      >
        <BrandIcon name="check" size={15} color="#41674D" />
        <BrandText weight="semibold" style={styles.actionText}>
          Record payment
        </BrandText>
        <BrandIcon name="chevron" size={13} color="#41674D" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#E0E8DD",
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 15,
    gap: 14,
    marginBottom: 12,
  },
  people: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    alignItems: "center",
  },
  copy: { flex: 1, minWidth: 90, gap: 5 },
  name: { fontSize: 13 },
  receiver: { flexDirection: "row", alignItems: "center", gap: 5 },
  detail: { fontSize: 11, color: "#7A847A", flexShrink: 1 },
  amount: { fontSize: 19, color: "#385B46", flexShrink: 1 },
  action: {
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: "#EDF3E9",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  actionText: { fontSize: 11, color: "#41674D" },
});
