import { Pressable, StyleSheet, View } from "react-native";
import Svg, { Circle, Path } from "react-native-svg";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Surface } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { formatCurrency } from "@/lib/currency";
import type { Currency } from "@/types/room";
import type { DashboardSummary } from "@/features/dashboard/calculations";

export function OverviewCard({
  summary,
  currency,
  onMembers,
  onPlan,
}: {
  summary: DashboardSummary;
  currency: Currency;
  onMembers: () => void;
  onPlan: () => void;
}) {
  const money = (value: number) => formatCurrency(value, currency);
  return (
    <View style={{ gap: 9 }}>
      <View style={styles.hero}>
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 360 240"
          preserveAspectRatio="xMaxYMin slice"
          style={StyleSheet.absoluteFill}
        >
          <Circle
            cx={330}
            cy={8}
            r={108}
            fill="none"
            stroke="#FFFFFF"
            opacity={0.09}
            strokeWidth={25}
          />
          <Circle
            cx={330}
            cy={8}
            r={155}
            fill="none"
            stroke="#FFFFFF"
            opacity={0.07}
            strokeWidth={1}
          />
          <Path
            d="M250 65L320 110L380 55"
            stroke="#FFFFFF"
            opacity={0.08}
            strokeWidth={30}
            fill="none"
          />
        </Svg>
        <View style={styles.heroTop}>
          <BrandText weight="medium" style={styles.heroLabel}>
            TOTAL SPENT THIS MONTH
          </BrandText>
          <View style={styles.expensePill}>
            <BrandText style={styles.expenseCount}>
              {summary.expenses.length} expenses
            </BrandText>
          </View>
        </View>
        <BrandText
          weight="displaySemibold"
          style={styles.bigAmount}
          adjustsFontSizeToFit
          numberOfLines={1}
          minimumFontScale={0.6}
        >
          {money(summary.spent)}
        </BrandText>
        <View style={styles.heroRule} />
        <View style={styles.heroBottom}>
          <View style={styles.heroStat}>
            <View style={styles.labelRow}>
              <BrandIcon name="wallet" color="#FFE1D2" size={13} />
              <BrandText style={styles.statLabel}>Collected</BrandText>
            </View>
            <BrandText
              weight="display"
              style={styles.statAmount}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {money(summary.collected)}
            </BrandText>
          </View>
          <View style={styles.statRule} />
          <View style={styles.heroStat}>
            <View style={styles.labelRow}>
              <BrandIcon name="spark" color="#FFE1D2" size={13} />
              <BrandText style={styles.statLabel}>
                {summary.balance < 0 ? "Shortfall" : "Left in the room"}
              </BrandText>
            </View>
            <BrandText
              weight="display"
              style={styles.statAmount}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {money(Math.abs(summary.balance))}
            </BrandText>
          </View>
        </View>
        <BrandText style={styles.heroNote}>
          Room balance = opening balance + collected − expenses.
        </BrandText>
      </View>
      <View style={styles.statsRow}>
        <Pressable
          accessibilityRole="button"
          onPress={onMembers}
          style={styles.half}
        >
          <Surface style={styles.smallCard}>
            <View style={styles.smallTop}>
              <BrandIcon name="users" size={16} color={colors.orangeInk} />
              <BrandText style={styles.smallLabel}>STILL TO COLLECT</BrandText>
            </View>
            <BrandText
              weight="displaySemibold"
              style={styles.smallAmount}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {money(summary.pending)}
            </BrandText>
            <BrandText style={styles.smallNote}>
              {summary.pendingCount
                ? `${summary.pendingCount} ${summary.pendingCount === 1 ? "roommate has" : "roommates have"} a balance`
                : "Everyone is up to date"}
            </BrandText>
          </Surface>
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={onPlan}
          style={styles.half}
        >
          <Surface
            style={[
              styles.smallCard,
              { backgroundColor: "#EAF0E4", borderColor: "#DCE5D5" },
            ]}
          >
            <View style={styles.smallTop}>
              <BrandIcon name="calendar" size={16} color={colors.sageInk} />
              <BrandText style={styles.smallLabel}>NEXT MONTH / EACH</BrandText>
            </View>
            <BrandText
              weight="displaySemibold"
              style={styles.smallAmount}
              numberOfLines={1}
              adjustsFontSizeToFit
            >
              {summary.nextContribution === null
                ? "Set a plan"
                : money(summary.nextContribution)}
            </BrandText>
            <BrandText style={styles.smallNote}>
              {summary.forecast === null
                ? "Add an estimated room budget"
                : "Estimate · includes this balance"}
            </BrandText>
          </Surface>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: colors.orangeInk,
    borderRadius: 25,
    padding: 16,
    overflow: "hidden",
  },
  heroTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  heroLabel: { fontSize: 9, letterSpacing: 1.45, color: "#FFE3D5", flex: 1 },
  expensePill: {
    borderWidth: 1,
    borderColor: "#FFFFFF30",
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 12,
  },
  expenseCount: { color: "#FFE3D5", fontSize: 9 },
  bigAmount: {
    color: colors.card,
    fontSize: 40,
    letterSpacing: -1.2,
    marginTop: 8,
    marginBottom: 11,
  },
  heroRule: { height: 1, backgroundColor: "#FFFFFF25", marginBottom: 11 },
  heroBottom: { flexDirection: "row", gap: 12 },
  heroStat: { flex: 1, gap: 5 },
  labelRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  statLabel: { color: "#FFE3D5", fontSize: 11 },
  statAmount: { fontSize: 22, color: colors.card, letterSpacing: -0.4 },
  statRule: { width: 1, backgroundColor: "#FFFFFF25" },
  heroNote: { color: "#F4C8B4", fontSize: 8, lineHeight: 13, marginTop: 10 },
  statsRow: { flexDirection: "row", gap: 8 },
  half: { flex: 1 },
  smallCard: { padding: 11, gap: 7, flexGrow: 1 },
  smallTop: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    flexWrap: "wrap",
  },
  smallLabel: { fontSize: 7.5, letterSpacing: 0.9, color: colors.muted },
  smallAmount: { fontSize: 22, letterSpacing: -0.6 },
  smallNote: { fontSize: 9, lineHeight: 15, color: colors.muted },
});
