import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { formatCurrency } from "@/lib/currency";
import type { Room } from "@/types/room";
import type { DashboardSummary } from "@/features/dashboard/calculations";

export function MonthlyCollectionCard({
  room,
  summary,
}: {
  room: Room;
  summary: DashboardSummary;
}) {
  const money = (value: number) => formatCurrency(value, room.currency);
  const maintainer = room.members.find(
    (member) => member.id === (room.maintainerId ?? room.members[0]?.id),
  );
  return (
    <View style={styles.card}>
      <BrandText weight="semibold" style={styles.title}>
        Monthly room fund
      </BrandText>
      <BrandText style={styles.text}>
        Maintained by {maintainer?.name ?? "your room maintainer"}
      </BrandText>
      <BrandText style={styles.text}>
        Room cash: {money(summary.cashBalance)} · Owed to members:{" "}
        {money(summary.reimbursementDue)}
      </BrandText>
      {summary.balance < 0 ? (
        <BrandText weight="semibold" style={styles.text}>
          Shortfall carried forward: {money(-summary.balance)}
        </BrandText>
      ) : null}
      {summary.monthlyBudget !== null ? (
        <>
          <BrandText style={styles.text}>
            Budget {money(summary.monthlyBudget)} · To collect{" "}
            {money(summary.collectionTarget ?? 0)}
          </BrandText>
          <BrandText style={styles.text}>
            Opening balance {money(summary.openingBalance)} · Pending{" "}
            {money(summary.pending)}
          </BrandText>
          <BrandText style={styles.text}>
            Balance for next month: {money(summary.balance)}
          </BrandText>
          <BrandText style={styles.hint}>
            Covered and pending use the monthly target, separate from actual
            spending.
          </BrandText>
        </>
      ) : (
        <BrandText style={styles.text}>
          Set a monthly budget to collect a fixed contribution from each
          roommate.
        </BrandText>
      )}
      <Pressable
        accessibilityRole="button"
        onPress={() =>
          router.navigate({
            pathname: "/rooms/[roomId]/settings",
            params: { roomId: room.id },
          })
        }
        style={styles.link}
      >
        <BrandText weight="semibold" style={styles.linkText}>
          Manage monthly budget →
        </BrandText>
      </Pressable>
      {summary.reimbursementDue > 0 ? (
        <Pressable
          accessibilityRole="button"
          style={styles.link}
          onPress={() =>
            router.navigate({
              pathname: "/rooms/[roomId]/expenses",
              params: { roomId: room.id },
            })
          }
        >
          <BrandText weight="semibold" style={styles.linkText}>
            Review reimbursements →
          </BrandText>
        </Pressable>
      ) : null}
    </View>
  );
}
const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#DFD2E9",
    backgroundColor: "#F0EBF5",
    padding: 13,
    borderRadius: 17,
    gap: 7,
  },
  title: { fontSize: 14, color: "#655173" },
  text: { fontSize: 11, lineHeight: 18, color: "#76648D" },
  hint: { fontSize: 10, lineHeight: 17, color: "#8B8092" },
  link: { minHeight: 44, justifyContent: "center" },
  linkText: { fontSize: 12, color: "#655173" },
});
