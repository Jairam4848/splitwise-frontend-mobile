import { StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { passwordSchema } from "@/lib/validation";

export function PasswordHint({ password }: { password: string }) {
  if (!passwordSchema.safeParse(password).success) return null;
  return (
    <View style={styles.row}>
      <View style={[styles.indicator, styles.valid]}>
        <BrandIcon name="check" size={10} color={colors.card} strokeWidth={2} />
      </View>
      <BrandText style={[styles.text, { color: colors.sageInk }]}>
        Looking good. Keep it just for you.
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
  text: { fontSize: 10, lineHeight: 16, color: colors.muted, flex: 1 },
});
