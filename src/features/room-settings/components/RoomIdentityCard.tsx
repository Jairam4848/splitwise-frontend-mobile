import { StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import type { Room } from "@/types/room";

export function RoomIdentityCard({ room }: { room: Room }) {
  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <BrandIcon name="home" size={27} color="#76648D" />
      </View>
      <View style={styles.copy}>
        <BrandText style={styles.label}>YOUR SHARED SPACE</BrandText>
        <BrandText
          weight="displaySemibold"
          style={styles.name}
          numberOfLines={2}
        >
          {room.name}
        </BrandText>
        <BrandText style={styles.detail}>
          {room.members.length}{" "}
          {room.members.length === 1 ? "roommate" : "roommates"} ·{" "}
          {room.currency}
        </BrandText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 13,
    padding: 16,
    backgroundColor: "#EDE5F3",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#DFD2E9",
  },
  icon: {
    width: 52,
    height: 52,
    borderRadius: 17,
    backgroundColor: "#FFFDFA",
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, gap: 5 },
  label: { fontSize: 8, letterSpacing: 1.1, color: "#897197" },
  name: { fontSize: 22, lineHeight: 27, color: "#584667" },
  detail: { fontSize: 11, color: "#81708B" },
});
