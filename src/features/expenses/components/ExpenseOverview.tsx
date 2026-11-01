import { SignupField } from "@/components/auth/SignupField";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { CATEGORIES, type Category } from "@/constants/categories";
import {
  categoryLabels,
  monthKey,
  monthLabel,
  shiftMonth,
} from "@/features/dashboard/calculations";
import { formatCurrency } from "@/lib/currency";
import type { Room } from "@/types/room";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";

export function ExpenseOverview({
  room,
  period,
  category,
  query,
  total,
  count,
  topCategory,
  visibleCount,
  onPeriod,
  onCategory,
  onQuery,
  onAdd,
}: {
  room: Room;
  period: string;
  category: Category | "all";
  query: string;
  total: number;
  count: number;
  topCategory?: Category;
  visibleCount: number;
  onPeriod: (value: string) => void;
  onCategory: (value: Category | "all") => void;
  onQuery: (value: string) => void;
  onAdd: () => void;
}) {
  return (
    <View style={styles.header}>
      <View style={styles.titleRow}>
        <View style={styles.copy}>
          <BrandText
            accessibilityRole="header"
            weight="displaySemibold"
            style={styles.title}
          >
            Expenses
          </BrandText>
          <BrandText style={styles.roomName} numberOfLines={1}>
            {room.name}
          </BrandText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Add expense"
          onPress={onAdd}
          style={({ pressed }) => [styles.add, pressed && { opacity: 0.7 }]}
        >
          <BrandIcon name="plus" size={18} color="#FFFFFF" />
          <BrandText weight="semibold" style={styles.addText}>
            Add new
          </BrandText>
        </Pressable>
      </View>
      <View style={styles.periodRow}>
        <View style={styles.periodChoices}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: period !== "all" }}
            onPress={() => onPeriod(monthKey())}
            style={[
              styles.periodChoice,
              period !== "all" && styles.selectedPeriod,
            ]}
          >
            <BrandText
              weight="medium"
              style={[
                styles.periodText,
                period !== "all" && styles.selectedText,
              ]}
            >
              Monthly
            </BrandText>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: period === "all" }}
            onPress={() => onPeriod("all")}
            style={[
              styles.periodChoice,
              period === "all" && styles.selectedPeriod,
            ]}
          >
            <BrandText
              weight="medium"
              style={[
                styles.periodText,
                period === "all" && styles.selectedText,
              ]}
            >
              All time
            </BrandText>
          </Pressable>
        </View>
      </View>
      <View style={styles.summary}>
        <View style={styles.summaryTop}>
          <BrandText style={styles.summaryLabel}>
            {period === "all" ? "ALL-TIME SPENDING" : "MONTHLY SPENDING"}
          </BrandText>
          <BrandIcon name="receipt" size={21} color="#D6C7FF" />
        </View>
        <BrandText
          weight="displaySemibold"
          style={styles.amount}
          numberOfLines={1}
          adjustsFontSizeToFit
        >
          {formatCurrency(total, room.currency)}
        </BrandText>
        <View style={styles.stats}>
          <BrandText style={styles.summaryDetail}>
            {count} {count === 1 ? "expense" : "expenses"}
          </BrandText>
          <BrandText style={styles.summaryDetail}>
            {topCategory
              ? `Top: ${categoryLabels[topCategory]}`
              : "A fresh start"}
          </BrandText>
        </View>
      </View>
      {period !== "all" ? (
        <View style={styles.monthRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Previous month"
            onPress={() => onPeriod(shiftMonth(period, -1))}
            style={styles.arrow}
          >
            <View style={styles.previous}>
              <BrandIcon name="chevron" size={15} color="#6A53B3" />
            </View>
          </Pressable>
          <BrandText weight="semibold" style={styles.month}>
            {monthLabel(period)}
          </BrandText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Next month"
            onPress={() => onPeriod(shiftMonth(period, 1))}
            style={styles.arrow}
          >
            <BrandIcon name="chevron" size={15} color="#6A53B3" />
          </Pressable>
        </View>
      ) : null}
      <SignupField
        label="FIND AN EXPENSE"
        icon="receipt"
        placeholder="Search description, payer, category"
        value={query}
        onChangeText={onQuery}
        autoCorrect={false}
        returnKeyType="search"
      />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filters}
      >
        {(["all", ...CATEGORIES] as const).map((value) => (
          <Pressable
            key={value}
            accessibilityRole="button"
            accessibilityState={{ selected: category === value }}
            onPress={() => onCategory(value)}
            style={[styles.chip, category === value && styles.activeChip]}
          >
            <BrandText
              weight="medium"
              style={[
                styles.chipText,
                category === value && styles.activeChipText,
              ]}
            >
              {value === "all" ? "All categories" : categoryLabels[value]}
            </BrandText>
          </Pressable>
        ))}
      </ScrollView>
      <View style={styles.listHeading}>
        <BrandText weight="displaySemibold" style={styles.listTitle}>
          Expense history
        </BrandText>
        <BrandText accessibilityLiveRegion="polite" style={styles.results}>
          {visibleCount} {visibleCount === 1 ? "result" : "results"}
        </BrandText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { gap: 17, marginBottom: 12 },
  titleRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  copy: { flex: 1, gap: 5 },
  title: { fontSize: 30, letterSpacing: -0.9 },
  roomName: { fontSize: 12, color: "#7F798B" },
  add: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#7360BB",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  addText: { fontSize: 11, color: "#FFFFFF" },
  periodRow: { flexDirection: "row" },
  periodChoices: {
    flexDirection: "row",
    padding: 3,
    backgroundColor: "#EDE9F1",
    borderRadius: 13,
  },
  periodChoice: {
    paddingHorizontal: 17,
    minHeight: 38,
    justifyContent: "center",
    borderRadius: 10,
  },
  selectedPeriod: { backgroundColor: "#FFFFFF" },
  periodText: { fontSize: 11, color: "#8A8294" },
  selectedText: { color: "#53436A" },
  summary: {
    padding: 21,
    borderRadius: 23,
    backgroundColor: "#302945",
    gap: 14,
  },
  summaryTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  summaryLabel: { fontSize: 9, letterSpacing: 1.3, color: "#D1C7DF" },
  amount: { fontSize: 35, letterSpacing: -1, color: "#FFFFFF" },
  stats: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: "#514763",
    paddingTop: 12,
  },
  summaryDetail: { color: "#D7CCE7", fontSize: 11, lineHeight: 17 },
  monthRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  arrow: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  previous: { transform: [{ rotate: "180deg" }] },
  month: { fontSize: 14 },
  filters: { gap: 8 },
  chip: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    justifyContent: "center",
    borderRadius: 10,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E6E0ED",
  },
  activeChip: { backgroundColor: "#E9E0F7", borderColor: "#BDA9DA" },
  chipText: { fontSize: 11, color: "#81768E" },
  activeChipText: { color: "#644BA9" },
  listHeading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginTop: 4,
  },
  listTitle: { fontSize: 19, letterSpacing: -0.4 },
  results: { fontSize: 10, color: "#81768E" },
});
