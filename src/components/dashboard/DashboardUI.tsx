import type { PropsWithChildren } from "react";
import { Pressable, StyleSheet, View, type ViewProps } from "react-native";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";

export function Surface({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.surface, style]} />;
}

export function SectionHeading({
  title,
  action,
  onPress,
}: {
  title: string;
  action?: string;
  onPress?: () => void;
}) {
  return (
    <View style={styles.sectionHeader}>
      <BrandText weight="displaySemibold" style={styles.sectionTitle}>
        {title}
      </BrandText>
      {action && onPress ? (
        <Pressable
          accessibilityRole="button"
          onPress={onPress}
          style={styles.textButton}
        >
          <BrandText weight="semibold" style={styles.textLink}>
            {action}
          </BrandText>
          <BrandIcon name="chevron" size={12} color={colors.orangeInk} />
        </Pressable>
      ) : null}
    </View>
  );
}

export function IconButton({
  icon,
  label,
  onPress,
  children,
}: PropsWithChildren<{
  icon: BrandIconName;
  label: string;
  onPress: () => void;
}>) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, pressed && { opacity: 0.6 }]}
    >
      <BrandIcon name={icon} size={21} />
      {children}
    </Pressable>
  );
}

export function Avatar({
  name,
  index = 0,
  size = 34,
}: {
  name: string;
  index?: number;
  size?: number;
}) {
  const fills = [
    colors.orangeLight,
    colors.sage,
    colors.lilac,
    "#ECE0C8",
    "#DDE6E9",
    "#EBDDDD",
  ];
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: fills[index % fills.length],
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <BrandText
        weight="semibold"
        style={{ fontSize: size * 0.33, color: colors.ink }}
      >
        {name
          .split(" ")
          .map((part) => part[0])
          .slice(0, 2)
          .join("")}
      </BrandText>
    </View>
  );
}

export const dashboardStyles = StyleSheet.create({
  muted: { fontSize: 12, lineHeight: 19, color: colors.muted },
  row: { flexDirection: "row", alignItems: "center" },
  smallLabel: { fontSize: 9, letterSpacing: 1.4, color: colors.muted },
});

const styles = StyleSheet.create({
  surface: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 21,
    padding: 18,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 9,
  },
  sectionTitle: { fontSize: 19, letterSpacing: -0.45 },
  textButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    minHeight: 44,
    paddingLeft: 8,
  },
  textLink: { fontSize: 11, color: colors.orangeInk },
  iconButton: {
    width: 44,
    height: 44,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 15,
    backgroundColor: colors.card,
    alignItems: "center",
    justifyContent: "center",
  },
});
