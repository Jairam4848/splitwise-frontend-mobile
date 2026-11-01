import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Surface } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { formatCurrency } from "@/lib/currency";
import type { DashboardSummary } from "@/features/dashboard/calculations";
import type { Currency, Member } from "@/types/room";

export function ActivityList({
  summary,
  members,
  currency,
  limit = 4,
}: {
  summary: DashboardSummary;
  members: Member[];
  currency: Currency;
  limit?: number;
}) {
  const [filter, setFilter] = useState<"all" | "contributions">("all");
  const name = (id: string) =>
    members.find((member) => member.id === id)?.name ?? "Roommate";
  const items = [
    ...summary.expenses.map((item) => ({
      id: item.id,
      title: item.description,
      detail: `Paid by ${name(item.paidBy)}`,
      amount: item.amount,
      date: item.createdAt,
      incoming: false,
    })),
    ...summary.contributions.map((item) => ({
      id: item.id,
      title: `${name(item.memberId)} contributed`,
      detail: "Room contribution",
      amount: item.amount,
      date: item.createdAt,
      incoming: true,
    })),
  ]
    .filter((item) => filter === "all" || item.incoming)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
  return (
    <Surface style={{ paddingVertical: 2 }}>
      <View style={styles.filters}>
        {(["all", "contributions"] as const).map((value) => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: filter === value }}
            onPress={() => setFilter(value)}
            style={styles.filter}
          >
            <BrandText
              weight={filter === value ? "semibold" : "regular"}
              style={[
                styles.filterText,
                filter === value && { color: colors.orangeInk },
              ]}
            >
              {value === "all" ? "All activity" : "Contributions"}
            </BrandText>
          </Pressable>
        ))}
      </View>
      {items.length ? (
        items.map((item, index) => (
          <View
            key={item.id}
            style={[styles.row, index > 0 && styles.separator]}
          >
            <View
              style={[
                styles.icon,
                {
                  backgroundColor: item.incoming
                    ? "#E7EDE0"
                    : colors.orangeLight,
                },
              ]}
            >
              <BrandIcon
                name={item.incoming ? "wallet" : "receipt"}
                size={18}
                color={item.incoming ? colors.sageInk : colors.orangeInk}
              />
            </View>
            <View style={{ flex: 1, gap: 5 }}>
              <BrandText
                weight="semibold"
                style={styles.title}
                numberOfLines={1}
              >
                {item.title}
              </BrandText>
              <BrandText style={styles.detail}>{item.detail}</BrandText>
            </View>
            <View style={styles.right}>
              <BrandText
                weight="semibold"
                style={[
                  styles.amount,
                  item.incoming && { color: colors.sageInk },
                ]}
              >
                {item.incoming ? "+" : "−"}
                {formatCurrency(item.amount, currency)}
              </BrandText>
              <BrandText style={styles.date}>
                {new Date(item.date).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                })}
              </BrandText>
            </View>
          </View>
        ))
      ) : (
        <BrandText style={styles.empty}>
          Nothing here yet. Add an expense or record a contribution to get
          started.
        </BrandText>
      )}
    </Surface>
  );
}

const styles = StyleSheet.create({
  filters: {
    flexDirection: "row",
    gap: 19,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  filter: { minHeight: 44, justifyContent: "center" },
  filterText: { fontSize: 10, color: colors.muted },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 14,
  },
  separator: { borderTopWidth: 1, borderTopColor: "#EFEAE1" },
  icon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 11 },
  detail: { fontSize: 9, color: colors.muted },
  right: { alignItems: "flex-end", gap: 5 },
  amount: { fontSize: 11 },
  date: { fontSize: 8, color: colors.muted },
  empty: {
    fontSize: 12,
    lineHeight: 20,
    color: colors.muted,
    paddingVertical: 20,
  },
});
