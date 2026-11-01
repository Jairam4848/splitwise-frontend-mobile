import { useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { useToastStore } from "@/store/toastStore";

export function Toast() {
  const toast = useToastStore((state) => state.toast);
  const dismiss = useToastStore((state) => state.dismiss);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => dismiss(toast.id), 4000);
    return () => clearTimeout(timer);
  }, [toast, dismiss]);

  if (!toast) return null;
  const color = toast.variant === "success" ? colors.sageInk : colors.error;
  return (
    <SafeAreaView
      edges={["bottom"]}
      pointerEvents="box-none"
      style={styles.container}
    >
      <View style={[styles.toast, { borderColor: color }]}>
        <BrandIcon
          name={toast.variant === "success" ? "check" : "bell"}
          size={20}
          color={color}
        />
        <BrandText
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={styles.message}
        >
          {toast.message}
        </BrandText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss message"
          onPress={() => dismiss(toast.id)}
          style={styles.close}
        >
          <BrandIcon name="close" size={18} color={colors.muted} />
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
    zIndex: 1000,
    alignItems: "center",
  },
  toast: {
    width: "100%",
    maxWidth: 480,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingLeft: 16,
    paddingVertical: 6,
    paddingRight: 4,
    borderWidth: 1,
    borderRadius: 16,
    backgroundColor: colors.card,
    elevation: 6,
  },
  message: { flex: 1, fontSize: 13, lineHeight: 20 },
  close: {
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
});
