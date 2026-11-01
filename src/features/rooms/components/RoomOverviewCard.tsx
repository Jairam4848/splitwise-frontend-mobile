import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { formatCurrency } from "@/lib/currency";
import type { Currency } from "@/types/room";

type Props = {
  spent: number;
  outstanding: number;
  count: number;
  currency: Currency;
  onAddExpense: () => void;
  onSettle: () => void;
};

export function RoomOverviewCard({
  spent,
  outstanding,
  count,
  currency,
  onAddExpense,
  onSettle,
}: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.heading}>
        <BrandText weight="medium" style={styles.label}>
          Total shared spending
        </BrandText>
        <View style={styles.badge}>
          <BrandText weight="medium" style={styles.badgeText}>
            All time
          </BrandText>
        </View>
      </View>
      <BrandText
        weight="displaySemibold"
        style={styles.amount}
        numberOfLines={1}
        adjustsFontSizeToFit
      >
        {formatCurrency(spent, currency)}
      </BrandText>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <BrandText style={styles.statLabel}>Between roommates</BrandText>
          <BrandText
            weight="semibold"
            style={styles.outstanding}
            numberOfLines={1}
            adjustsFontSizeToFit
          >
            {outstanding
              ? formatCurrency(outstanding, currency)
              : "All settled up"}
          </BrandText>
          {outstanding > 0 ? (
            <BrandText style={styles.statNote}>left to settle</BrandText>
          ) : null}
        </View>
        <View style={[styles.stat, styles.countStat]}>
          <BrandText style={styles.statLabel}>Shared expenses</BrandText>
          <BrandText weight="displaySemibold" style={styles.count}>
            {count}
          </BrandText>
        </View>
      </View>
      <View style={styles.actions}>
        <Pressable
          accessibilityRole="button"
          onPress={onAddExpense}
          style={({ pressed }) => [styles.add, pressed && styles.pressed]}
        >
          <BrandIcon name="plus" size={19} color="#253B35" />
          <BrandText weight="semibold" style={styles.addText}>
            Add expense
          </BrandText>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onSettle}
          style={({ pressed }) => [styles.settle, pressed && styles.pressed]}
        >
          <BrandIcon name="wallet" size={17} color="#F4F7EE" />
          <BrandText weight="semibold" style={styles.settleText}>
            Settle up
          </BrandText>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: "#253B35", borderRadius: 24, padding: 22, gap: 12 },
  heading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
  },
  label: { flex: 1, fontSize: 12, lineHeight: 18, color: "#D2DDD5" },
  badge: {
    borderWidth: 1,
    borderColor: "#50615A",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: { fontSize: 9, color: "#DFE6DF" },
  amount: {
    fontSize: 36,
    letterSpacing: -1.2,
    color: "#FAFCF6",
    marginBottom: 2,
  },
  stats: {
    flexDirection: "row",
    paddingTop: 15,
    paddingBottom: 5,
    borderTopWidth: 1,
    borderTopColor: "#496057",
    gap: 16,
  },
  stat: { flex: 1, minWidth: 0, gap: 5 },
  countStat: {
    flex: 0.8,
    borderLeftWidth: 1,
    borderLeftColor: "#496057",
    paddingLeft: 16,
  },
  statLabel: { fontSize: 10, lineHeight: 15, color: "#BCCBC2" },
  outstanding: { color: "#D9F18B", fontSize: 17 },
  statNote: { fontSize: 10, color: "#BCCBC2" },
  count: { fontSize: 23, color: "#FAFCF6" },
  actions: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 3 },
  add: {
    flex: 1.2,
    minWidth: 120,
    minHeight: 46,
    borderRadius: 13,
    backgroundColor: "#D9F18B",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingHorizontal: 10,
  },
  addText: { fontSize: 12, color: "#253B35" },
  settle: {
    flex: 1,
    minWidth: 100,
    minHeight: 46,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: "#6A7D70",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
    paddingHorizontal: 10,
  },
  settleText: { fontSize: 12, color: "#F4F7EE" },
  pressed: { opacity: 0.7 },
});
