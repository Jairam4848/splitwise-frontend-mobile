import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { formatCurrency } from "@/lib/currency";
import type { Currency } from "@/types/room";
import type { Roommate } from "@/types/roommate";

export function RoommateCard({
  member,
  index,
  currency,
  isYou,
  onRecord,
}: {
  member: Roommate;
  index: number;
  currency: Currency;
  isYou: boolean;
  onRecord: () => void;
}) {
  const pending = member.remaining > 0;
  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <Avatar name={member.name} index={index} size={45} />
        <View style={styles.copy}>
          <BrandText weight="semibold" style={styles.name}>
            {member.name}
            {isYou ? " (you)" : ""}
          </BrandText>
          <BrandText style={styles.subtitle}>Roommate</BrandText>
        </View>
        <View style={[styles.badge, pending && styles.pendingBadge]}>
          <BrandText
            weight="medium"
            style={[styles.badgeText, pending && styles.pendingText]}
          >
            {member.status === "Extra" ? "Credit" : member.status}
          </BrandText>
        </View>
      </View>
      <View style={styles.amounts}>
        <View style={styles.copy}>
          <BrandText style={styles.label}>Contributed</BrandText>
          <BrandText weight="semibold" style={styles.amount}>
            {formatCurrency(member.paid, currency)}
          </BrandText>
        </View>
        <View style={styles.right}>
          <BrandText style={styles.label}>
            {pending
              ? "Left to contribute"
              : member.remaining < 0
                ? "Extra contribution"
                : "Expense share"}
          </BrandText>
          <BrandText
            weight="semibold"
            style={[
              styles.amount,
              pending ? styles.pendingText : styles.credit,
            ]}
          >
            {formatCurrency(
              pending
                ? member.remaining
                : member.remaining < 0
                  ? -member.remaining
                  : member.required,
              currency,
            )}
          </BrandText>
        </View>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Record a contribution for ${member.name}`}
        onPress={onRecord}
        style={({ pressed }) => [styles.action, pressed && { opacity: 0.65 }]}
      >
        <BrandIcon name="wallet" size={16} color="#76648D" />
        <BrandText weight="medium" style={styles.actionText}>
          Record contribution
        </BrandText>
        <BrandIcon name="chevron" size={13} color="#76648D" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 17,
    borderWidth: 1,
    borderColor: "#E9E2ED",
    borderRadius: 22,
    backgroundColor: "#FFFDFA",
    marginBottom: 12,
    gap: 16,
  },
  heading: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 10,
  },
  copy: { flex: 1, minWidth: 90, gap: 5 },
  name: { fontSize: 14, lineHeight: 20 },
  subtitle: { fontSize: 10, color: "#93879A" },
  badge: {
    backgroundColor: "#EAF0E4",
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  badgeText: { fontSize: 9, color: "#4C6551" },
  pendingBadge: { backgroundColor: "#F9E7DC" },
  pendingText: { color: "#BA4526" },
  amounts: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: "#EEE7E0",
  },
  label: { fontSize: 10, lineHeight: 16, color: "#8C8192" },
  amount: { fontSize: 16 },
  right: { flex: 1, minWidth: 100, alignItems: "flex-end", gap: 5 },
  credit: { color: "#4C6551" },
  action: {
    minHeight: 44,
    backgroundColor: "#F4EFF8",
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  actionText: { fontSize: 11, color: "#76648D" },
});
