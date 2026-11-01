import type { PropsWithChildren } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export function Screen({
  title,
  children,
  includeTopInset = false,
}: PropsWithChildren<{ title: string; includeTopInset?: boolean }>) {
  return (
    <SafeAreaView
      style={styles.root}
      edges={
        includeTopInset
          ? ["top", "left", "right", "bottom"]
          : ["left", "right"]
      }
    >
      <KeyboardAvoidingView
        style={styles.root}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.content}
        >
          <Text accessibilityRole="header" style={styles.title}>
            {title}
          </Text>
          {children}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f3f8f6" },
  content: {
    padding: 20,
    gap: 16,
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    flexGrow: 1,
  },
  title: { fontSize: 28, fontWeight: "700", color: "#173b32" },
});
