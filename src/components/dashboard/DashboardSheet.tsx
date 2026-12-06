import type { PropsWithChildren } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useReducedMotion } from "react-native-reanimated";
import { BrandText } from "@/components/brand/BrandText";
import { IconButton } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import { Toast } from "@/components/Toast";

export function DashboardSheet({
  title,
  visible,
  onClose,
  children,
}: PropsWithChildren<{
  title: string;
  visible: boolean;
  onClose: () => void;
}>) {
  const reducedMotion = useReducedMotion();
  return (
    <Modal
      transparent
      visible={visible}
      animationType={reducedMotion ? "none" : "fade"}
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close dialog"
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />
        <SafeAreaView
          edges={["bottom", "left", "right"]}
          style={styles.sheet}
          accessibilityViewIsModal
        >
          <View style={styles.handle} />
          <View style={styles.header}>
            <BrandText
              accessibilityRole="header"
              weight="displaySemibold"
              style={styles.title}
            >
              {title}
            </BrandText>
            <IconButton icon="close" label="Close dialog" onPress={onClose} />
          </View>
          <ScrollView
            key={title}
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={styles.content}
          >
            {children}
          </ScrollView>
        </SafeAreaView>
        {visible ? <Toast hostOnly /> : null}
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "#2C2A2680",
  },
  sheet: {
    backgroundColor: colors.paper,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: "88%",
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingTop: 11,
  },
  handle: {
    width: 35,
    height: 4,
    backgroundColor: "#D5CCBE",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingHorizontal: 22,
    marginBottom: 15,
  },
  title: { fontSize: 23, flex: 1 },
  content: { paddingHorizontal: 22, paddingBottom: 25, gap: 16 },
});
