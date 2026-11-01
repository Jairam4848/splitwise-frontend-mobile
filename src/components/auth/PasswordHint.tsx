import { StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";

export function PasswordHint({ password }: { password: string }) {
  const validLength = password.length >= 8 && password.length <= 128;
  return (
    <View style={styles.row}>
      <View style={[styles.indicator, validLength && styles.valid]}>
        {validLength ? (
          <BrandIcon
            name="check"
            size={10}
            color={colors.card}
            strokeWidth={2}
          />
        ) : (
          <View style={styles.dot} />
        )}
      </View>
      <BrandText
        style={[styles.text, validLength && { color: colors.sageInk }]}
      >
        {validLength
          ? "Looking good. Keep it just for you."
          : "8–128 characters. A little secret, just for you."}
      </BrandText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 6, alignItems: "center", paddingLeft: 2 },
  indicator: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: "#C8BFAF",
    alignItems: "center",
    justifyContent: "center",
  },
  valid: { borderColor: colors.sageInk, backgroundColor: colors.sageInk },
  dot: { width: 3, height: 3, borderRadius: 2, backgroundColor: "#AA9F8D" },
  text: { fontSize: 10, lineHeight: 16, color: colors.muted, flex: 1 },
});
