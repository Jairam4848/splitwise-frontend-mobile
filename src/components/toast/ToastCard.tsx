import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";

export function ToastCard({
  variant,
  title,
  message,
  onDismiss,
}: {
  variant: "success" | "error";
  title?: string;
  message?: string;
  onDismiss: () => void;
}) {
  const success = variant === "success";
  const accent = success ? "#4C6551" : "#B33828";
  return (
    <View style={styles.wrapper}>
      <View
        style={[styles.card, { borderColor: success ? "#DCE7D7" : "#F0D8CF" }]}
      >
        <View style={[styles.accent, { backgroundColor: accent }]} />
        <View
          style={[
            styles.icon,
            { backgroundColor: success ? "#EAF0E4" : "#FBEAE3" },
          ]}
        >
          <BrandIcon
            name={success ? "check" : "bell"}
            size={20}
            color={accent}
            strokeWidth={2}
          />
        </View>
        <View
          accessibilityRole="alert"
          accessibilityLiveRegion={success ? "polite" : "assertive"}
          style={styles.copy}
        >
          <BrandText weight="semibold" style={styles.title}>
            {title}
          </BrandText>
          <BrandText style={styles.message}>{message}</BrandText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss notification"
          onPress={onDismiss}
          style={({ pressed }) => [styles.close, pressed && { opacity: 0.5 }]}
        >
          <BrandIcon name="close" size={16} color="#8B8092" />
        </Pressable>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  wrapper: { width: "100%", maxWidth: 500, paddingHorizontal: 14 },
  card: {
    width: "100%",
    minHeight: 76,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFDFA",
    borderWidth: 1,
    borderRadius: 19,
    paddingLeft: 14,
    paddingRight: 3,
    paddingVertical: 10,
    gap: 10,
    boxShadow: "0px 8px 24px rgba(51, 37, 64, 0.13)",
    overflow: "hidden",
  },
  accent: {
    position: "absolute",
    left: 0,
    top: 15,
    bottom: 15,
    width: 3,
    borderRadius: 3,
  },
  icon: {
    width: 37,
    height: 39,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, minWidth: 0, gap: 4 },
  title: { fontSize: 12, lineHeight: 18, color: "#45394D" },
  message: { fontSize: 11, lineHeight: 17, color: "#817587" },
  close: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
