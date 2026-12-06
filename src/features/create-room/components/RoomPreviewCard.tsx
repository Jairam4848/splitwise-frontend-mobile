import { StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import type { Currency } from "@/types/room";

export function RoomPreviewCard({
  name,
  ownerName,
  currency,
}: {
  name: string;
  ownerName: string;
  currency: Currency;
}) {
  return (
    <View style={styles.card}>
      <View style={styles.icon}>
        <BrandIcon name="home" size={29} color="#76648D" />
      </View>
      <View style={styles.copy}>
        <BrandText weight="semibold" style={styles.eyebrow}>
          YOUR NEXT SHARED SPACE
        </BrandText>
        <BrandText
          weight="displaySemibold"
          style={styles.name}
          numberOfLines={2}
        >
          {name.trim() || "A place for your people"}
        </BrandText>
        <BrandText style={styles.detail} numberOfLines={2}>
          {ownerName.trim() || "You"} · First roommate · {currency}
        </BrandText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    gap: 12,
    borderRadius: 22,
    backgroundColor: "#EDE5F3",
    borderWidth: 1,
    borderColor: "#DFD2E9",
  },
  icon: {
    width: 52,
    height: 55,
    borderRadius: 18,
    backgroundColor: "#FFFDFAAA",
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, minWidth: 0, gap: 6 },
  eyebrow: { fontSize: 7, letterSpacing: 1, color: "#9B7EAD" },
  name: { fontSize: 20, lineHeight: 25, letterSpacing: -0.4, color: "#584667" },
  detail: { fontSize: 10, lineHeight: 17, color: "#8B7598" },
});
