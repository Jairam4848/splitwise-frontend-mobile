import { StyleSheet, View } from "react-native";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";

export function AuthHeader({ note }: { note: string }) {
  return (
    <View style={styles.header}>
      <View style={styles.wordmark}>
        <BrandMark size={35} />
        <View>
          <BrandText weight="displaySemibold" style={styles.name}>
            RoomSplit
          </BrandText>
          <BrandText weight="medium" style={styles.wise}>
            WISE
          </BrandText>
        </View>
      </View>
      <View style={styles.pill}>
        <View style={styles.dot} />
        <BrandText weight="medium" style={styles.note}>
          {note}
        </BrandText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
  },
  wordmark: { flexDirection: "row", alignItems: "center", gap: 9 },
  name: { fontSize: 17, letterSpacing: -0.5, lineHeight: 21 },
  wise: {
    fontSize: 8,
    letterSpacing: 3.8,
    color: colors.muted,
    lineHeight: 13,
  },
  pill: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.orange },
  note: { fontSize: 9, color: "#766E61" },
});
