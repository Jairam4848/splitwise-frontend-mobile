import { StyleSheet, View } from "react-native";
import Svg, { Circle } from "react-native-svg";
import { BrandText } from "@/components/brand/BrandText";
import { Surface } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { formatCurrency } from "@/lib/currency";
import type { DashboardSummary } from "@/features/dashboard/calculations";
import type { Currency } from "@/types/room";

const palette = [colors.orange, "#81956D", "#B4A0C2", "#D5B57D"];

export function SpendingChart({
  summary,
  currency,
}: {
  summary: DashboardSummary;
  currency: Currency;
}) {
  const buckets =
    summary.categories.length <= 4
      ? summary.categories
      : [
          ...summary.categories.slice(0, 3),
          {
            key: "remaining",
            label: "Everything else",
            amount: summary.categories
              .slice(3)
              .reduce((sum, category) => sum + category.amount, 0),
          },
        ];
  const circumference = 2 * Math.PI * 51;
  const segments = buckets.map((category, index) => {
    const length = summary.spent
      ? (category.amount / summary.spent) * circumference
      : 0;
    const offset = summary.spent
      ? (buckets.slice(0, index).reduce((sum, item) => sum + item.amount, 0) /
          summary.spent) *
        circumference
      : 0;
    return { ...category, offset, length, color: palette[index] };
  });
  return (
    <Surface style={{ gap: 20 }}>
      {summary.spent ? (
        <View style={styles.chartRow}>
          <View
            style={styles.donut}
            accessibilityLabel={`Largest category: ${buckets[0].label}, ${Math.round((buckets[0].amount / summary.spent) * 100)} percent`}
          >
            <Svg width={126} height={126} viewBox="0 0 126 126">
              <Circle
                cx={63}
                cy={63}
                r={51}
                stroke={colors.line}
                strokeWidth={12}
                fill="none"
              />
              {segments.map((segment) => (
                <Circle
                  key={segment.key}
                  cx={63}
                  cy={63}
                  r={51}
                  stroke={segment.color}
                  strokeWidth={12}
                  fill="none"
                  strokeDasharray={`${Math.max(0, segment.length - 3)} ${circumference}`}
                  strokeDashoffset={-segment.offset}
                  transform="rotate(-90 63 63)"
                />
              ))}
            </Svg>
            <View style={styles.donutLabel}>
              <BrandText weight="displaySemibold" style={styles.percent}>
                {Math.round((buckets[0].amount / summary.spent) * 100)}%
              </BrandText>
              <BrandText style={styles.donutNote}>{buckets[0].label}</BrandText>
            </View>
          </View>
          <View style={styles.legend}>
            {segments.map((segment) => (
              <View key={segment.key} style={styles.legendRow}>
                <View
                  style={[styles.legendDot, { backgroundColor: segment.color }]}
                />
                <View style={{ flex: 1, gap: 3 }}>
                  <BrandText style={styles.category}>{segment.label}</BrandText>
                  <BrandText weight="semibold" style={styles.categoryAmount}>
                    {formatCurrency(segment.amount, currency)}
                  </BrandText>
                </View>
              </View>
            ))}
          </View>
        </View>
      ) : (
        <BrandText style={styles.empty}>
          Your spending story starts with your first expense.
        </BrandText>
      )}
      <View style={styles.divider} />
      <View style={styles.weekHeader}>
        <BrandText weight="semibold" style={styles.weekTitle}>
          A little week-by-week view
        </BrandText>
        <BrandText style={styles.weekHint}>Actual expenses</BrandText>
      </View>
      <View style={styles.bars}>
        {summary.weekly.map((amount, index) => (
          <View key={index} style={styles.barColumn}>
            <View style={styles.barTrack}>
              <View
                style={[
                  styles.bar,
                  {
                    height: `${amount ? Math.max(4, (amount / Math.max(1, ...summary.weekly)) * 100) : 0}%`,
                    backgroundColor:
                      amount === Math.max(...summary.weekly)
                        ? colors.orange
                        : "#E9BC9F",
                  },
                ]}
              />
            </View>
            <BrandText style={styles.weekLabel}>W{index + 1}</BrandText>
          </View>
        ))}
      </View>
    </Surface>
  );
}

const styles = StyleSheet.create({
  chartRow: { flexDirection: "row", alignItems: "center", gap: 19 },
  donut: { width: 126, height: 126 },
  donutLabel: {
    ...StyleSheet.absoluteFill,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  percent: { fontSize: 26, letterSpacing: -1 },
  donutNote: {
    fontSize: 9,
    color: colors.muted,
    marginTop: 3,
    textAlign: "center",
  },
  legend: { flex: 1, gap: 12 },
  legendRow: { flexDirection: "row", alignItems: "flex-start", gap: 7 },
  legendDot: { width: 6, height: 6, borderRadius: 2, marginTop: 3 },
  category: { fontSize: 10, color: colors.muted },
  categoryAmount: { fontSize: 11 },
  divider: { height: 1, backgroundColor: colors.line },
  weekHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  weekTitle: { fontSize: 10 },
  weekHint: { fontSize: 8, color: colors.muted },
  bars: { flexDirection: "row", gap: 20, paddingHorizontal: 9 },
  barColumn: { flex: 1, gap: 8, alignItems: "center" },
  barTrack: {
    height: 49,
    width: "100%",
    justifyContent: "flex-end",
    backgroundColor: "#F5F1E9",
    borderRadius: 5,
    overflow: "hidden",
  },
  bar: { width: "100%", borderRadius: 5 },
  weekLabel: { fontSize: 9, color: colors.muted },
  empty: { fontSize: 13, color: colors.muted, lineHeight: 21 },
});
