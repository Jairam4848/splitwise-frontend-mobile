import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon } from "@/components/brand/BrandIcon";
import type { ScheduledBill } from "@/schemas/dashboard";
import { View, StyleSheet } from "react-native";
import { SectionHeading, Surface } from "@/components/dashboard/DashboardUI";
import { formatCurrency } from "@/lib/currency";
import type { Currency } from "@/types/room";
import { colors } from "@/constants/colors";

type DashboardUpcomingBillsProps = {
  dueBills: ScheduledBill[];
  currency: Currency;
  onBills: () => void;
};

export function DashboardUpcomingBills({
  dueBills,
  currency,
  onBills,
}: DashboardUpcomingBillsProps) {
  return (
    <View>
      <SectionHeading
        title="On the horizon"
        action="All bills"
        onPress={onBills}
      />
      <Surface style={{ gap: 16 }}>
        {dueBills.length ? (
          dueBills.slice(0, 2).map((bill) => (
            <View key={bill.id} style={styles.billRow}>
              <View style={styles.billIcon}>
                <BrandIcon name="calendar" size={18} color={colors.lilacInk} />
              </View>
              <View style={{ flex: 1, gap: 5 }}>
                <BrandText weight="semibold" style={styles.billTitle}>
                  {bill.title}
                </BrandText>
                <BrandText style={styles.billDue}>
                  Due{" "}
                  {new Date(bill.dueAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                  })}
                </BrandText>
              </View>
              <BrandText weight="semibold" style={styles.billAmount}>
                {formatCurrency(bill.amount, currency)}
              </BrandText>
            </View>
          ))
        ) : (
          <BrandText style={styles.description}>
            No planned bills for this month. Actual bills appear in Expenses
            when you record them.
          </BrandText>
        )}
        <BrandText style={styles.estimateNote}>
          Planned amounts are estimates, excluded from actual spending.
        </BrandText>
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  billRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  billIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: colors.lilac,
    alignItems: "center",
    justifyContent: "center",
  },
  billTitle: { fontSize: 11 },
  billDue: { fontSize: 9, color: colors.muted },
  billAmount: { fontSize: 12 },
  estimateNote: { fontSize: 8, color: colors.muted, lineHeight: 14 },
  description: { fontSize: 12, lineHeight: 21, color: colors.muted },
});
