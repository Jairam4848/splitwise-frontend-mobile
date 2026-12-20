import { useRef, useState } from "react";
import { authApi } from "@/lib/api";
import { router } from "expo-router";
import { Pressable, StyleSheet } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { useAuthStore } from "@/store/authStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useExpenseStore } from "@/store/expenseStore";
import { useRoomStore } from "@/store/roomStore";
import { useToastStore } from "@/store/toastStore";

export function SignOutSheet({ onClose }: { onClose: () => void }) {
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  async function signOut() {
    if (busy.current) return;
    busy.current = true;
    setPending(true);
    try {
      if (useAuthStore.getState().token) await authApi.logout();
    } catch (error) {
      useToastStore
        .getState()
        .show(
          error instanceof Error ? error.message : "Unable to sign out",
          "error",
        );
      busy.current = false;
      setPending(false);
      return;
    }
    useExpenseStore.getState().reset();
    useDashboardStore.getState().reset();
    useRoomStore.getState().reset();
    useAuthStore.getState().clearSession();
    onClose();
    router.replace("/auth/login");
    useToastStore.getState().show("You have been signed out.");
  }
  return (
    <DashboardSheet title="Sign out?" visible onClose={onClose}>
      <BrandText style={styles.description}>
        Your account and API-created rooms are saved on the backend. Expenses,
        budgets and other local preview changes are cleared when you sign out.
      </BrandText>
      <Pressable
        accessibilityRole="button"
        onPress={signOut}
        disabled={pending}
        style={styles.confirm}
      >
        <BrandText weight="semibold" style={styles.confirmText}>
          {pending ? "Signing out..." : "Sign out"}
        </BrandText>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        onPress={onClose}
        style={styles.cancel}
      >
        <BrandText weight="medium" style={styles.cancelText}>
          Stay signed in
        </BrandText>
      </Pressable>
    </DashboardSheet>
  );
}

const styles = StyleSheet.create({
  description: { fontSize: 13, lineHeight: 22, color: "#756F65" },
  confirm: {
    minHeight: 50,
    borderRadius: 14,
    backgroundColor: "#B94C39",
    alignItems: "center",
    justifyContent: "center",
  },
  confirmText: { color: "#FFFFFF", fontSize: 12 },
  cancel: { minHeight: 44, alignItems: "center", justifyContent: "center" },
  cancelText: { color: "#76648D", fontSize: 12 },
});
