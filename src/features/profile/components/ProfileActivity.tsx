import { StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";

export function ProfileActivity({
  rooms,
  expenses,
  payments,
  preview,
}: {
  rooms: number;
  expenses: number;
  payments: number;
  preview: boolean;
}) {
  return (
    <View style={styles.section}>
      <BrandText weight="semibold" style={styles.heading}>
        {preview ? "This local session" : "Your room activity"}
      </BrandText>
      <View style={styles.stats}>
        {[
          { label: "Rooms", value: rooms },
          { label: "Expenses", value: expenses },
          { label: "Repayments", value: payments },
        ].map((stat, index) => (
          <View
            key={stat.label}
            style={[styles.stat, index > 0 && styles.divider]}
          >
            <BrandText weight="displaySemibold" style={styles.number}>
              {stat.value}
            </BrandText>
            <BrandText style={styles.label}>{stat.label}</BrandText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  heading: { fontSize: 14 },
  stats: {
    flexDirection: "row",
    paddingVertical: 16,
    backgroundColor: "#FFFDFA",
    borderWidth: 1,
    borderColor: "#E9E0ED",
    borderRadius: 18,
  },
  stat: { flex: 1, alignItems: "center", gap: 5 },
  divider: { borderLeftWidth: 1, borderLeftColor: "#EEE6F1" },
  number: { fontSize: 24, color: "#76648D" },
  label: { fontSize: 10, color: "#97879F" },
});
