import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";

export function ProfileMenuItem({
  title,
  description,
  icon,
  onPress,
  last = false,
}: {
  title: string;
  description: string;
  icon: BrandIconName;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        !last && styles.border,
        pressed && { opacity: 0.65 },
      ]}
    >
      <View style={styles.icon}>
        <BrandIcon name={icon} size={19} color="#76648D" />
      </View>
      <View style={styles.copy}>
        <BrandText weight="medium" style={styles.title}>
          {title}
        </BrandText>
        <BrandText style={styles.description}>{description}</BrandText>
      </View>
      <BrandIcon name="chevron" size={13} color="#A798AE" />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    paddingVertical: 13,
    minHeight: 65,
  },
  border: { borderBottomWidth: 1, borderBottomColor: "#F0E9F2" },
  icon: {
    width: 35,
    height: 37,
    borderRadius: 12,
    backgroundColor: "#F3EDF7",
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, gap: 4 },
  title: { fontSize: 13 },
  description: { fontSize: 10, lineHeight: 16, color: "#97879F" },
});
