import { StyleSheet, View } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { formatCurrency } from "@/lib/currency";
import type { Room } from "@/types/room";

export function RoomBalances({
  room,
  balances,
}: {
  room: Room;
  balances: Record<string, number>;
}) {
  return (
    <View style={styles.card}>
      {room.members.map((member, index) => {
        const balance = balances[member.id] ?? 0;
        return (
          <View
            key={member.id}
            style={[styles.row, index > 0 && styles.border]}
          >
            <Avatar name={member.name} index={index} size={33} />
            <View style={styles.copy}>
              <BrandText weight="medium" style={styles.name}>
                {member.name}
              </BrandText>
              <BrandText style={styles.note}>
                {balance < 0
                  ? "Needs to pay"
                  : balance > 0
                    ? "Gets back"
                    : "Settled up"}
              </BrandText>
            </View>
            <BrandText
              weight="semibold"
              style={[
                styles.amount,
                { color: balance < 0 ? "#AF684A" : "#41674D" },
              ]}
            >
              {formatCurrency(Math.abs(balance), room.currency)}
            </BrandText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    paddingHorizontal: 15,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E0E8DD",
  },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
    paddingVertical: 13,
  },
  border: { borderTopWidth: 1, borderTopColor: "#EDF1E8" },
  copy: { flex: 1, minWidth: 80, gap: 4 },
  name: { fontSize: 12 },
  note: { fontSize: 10, color: "#849084" },
  amount: { fontSize: 13 },
});
