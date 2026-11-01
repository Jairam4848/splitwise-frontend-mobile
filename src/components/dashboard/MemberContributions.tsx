import { Pressable, StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar, Surface } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { formatCurrency } from "@/lib/currency";
import type { DashboardSummary } from "@/features/dashboard/calculations";
import type { Currency } from "@/types/room";

export function MemberContributions({
  members,
  currency,
  limit,
  onSelect,
}: {
  members: DashboardSummary["members"];
  currency: Currency;
  limit?: number;
  onSelect: (memberId: string) => void;
}) {
  const sorted = [...members].sort((a, b) => b.remaining - a.remaining);
  return (
    <Surface style={{ paddingVertical: 2 }}>
      {sorted.slice(0, limit ?? sorted.length).map((member, index) => (
        <Pressable
          key={member.id}
          accessibilityRole="button"
          accessibilityLabel={`Record contribution for ${member.name}`}
          onPress={() => onSelect(member.id)}
          style={[styles.member, index > 0 && styles.separator]}
        >
          <Avatar
            name={member.name}
            index={members.findIndex((person) => person.id === member.id)}
          />
          <View style={{ flex: 1, gap: 5 }}>
            <View style={styles.nameRow}>
              <BrandText weight="semibold" style={styles.name}>
                {member.name}
              </BrandText>
              <View
                style={[
                  styles.badge,
                  {
                    backgroundColor:
                      member.remaining > 0 ? colors.orangeLight : "#E9EEE3",
                  },
                ]}
              >
                <BrandText
                  style={[
                    styles.status,
                    {
                      color:
                        member.remaining > 0
                          ? colors.orangeInk
                          : colors.sageInk,
                    },
                  ]}
                >
                  {member.status}
                </BrandText>
              </View>
            </View>
            <BrandText style={styles.paid}>
              {formatCurrency(member.paid, currency)} contributed
            </BrandText>
          </View>
          <View style={styles.amountColumn}>
            <BrandText
              weight="semibold"
              style={[
                styles.amount,
                {
                  color:
                    member.remaining > 0 ? colors.orangeInk : colors.sageInk,
                },
              ]}
            >
              {formatCurrency(Math.abs(member.remaining), currency)}
            </BrandText>
            <BrandText style={styles.amountLabel}>
              {member.remaining > 0
                ? "left to contribute"
                : member.remaining < 0
                  ? "extra contribution"
                  : "balanced"}
            </BrandText>
          </View>
        </Pressable>
      ))}
    </Surface>
  );
}

const styles = StyleSheet.create({
  member: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 15,
    minHeight: 66,
  },
  separator: { borderTopWidth: 1, borderTopColor: "#EFEAE1" },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    flexWrap: "wrap",
  },
  name: { fontSize: 12 },
  badge: { paddingHorizontal: 5, paddingVertical: 3, borderRadius: 5 },
  status: { fontSize: 7 },
  paid: { fontSize: 9, color: colors.muted },
  amountColumn: { alignItems: "flex-end", gap: 5 },
  amount: { fontSize: 12 },
  amountLabel: { fontSize: 8, color: colors.muted },
});
