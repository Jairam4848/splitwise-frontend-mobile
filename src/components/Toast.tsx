import { useEffect } from "react";
import NativeToast, { type ToastConfig } from "react-native-toast-message";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useReducedMotion } from "react-native-reanimated";
import { ToastCard } from "@/components/toast/ToastCard";
import { useToastStore } from "@/store/toastStore";

const config: ToastConfig = {
  success: ({ text1, text2, hide }) => (
    <ToastCard
      variant="success"
      title={text1}
      message={text2}
      onDismiss={hide}
    />
  ),
  error: ({ text1, text2, hide }) => (
    <ToastCard variant="error" title={text1} message={text2} onDismiss={hide} />
  ),
};

// Modal hosts share the appearance; the root alone bridges Zustand events.
export function Toast({ hostOnly = false }: { hostOnly?: boolean }) {
  const toast = useToastStore((state) => state.toast);
  const insets = useSafeAreaInsets();
  const reducedMotion = useReducedMotion();
  const topOffset = insets.top + 12;
  useEffect(() => {
    if (hostOnly) return;
    if (!toast) {
      NativeToast.hide();
      return;
    }
    NativeToast.show({
      type: toast.variant,
      text1:
        toast.variant === "success" ? "All done" : "Something needs attention",
      text2: toast.message,
      position: "top",
      topOffset,
      visibilityTime: toast.variant === "error" ? 6000 : 4500,
      onHide: () => useToastStore.getState().dismiss(toast.id),
    });
  }, [toast, hostOnly, topOffset]);
  return (
    <NativeToast
      config={config}
      position="top"
      topOffset={topOffset}
      animationConfig={{
        enter: { type: "timing", duration: reducedMotion ? 0 : 320 },
        exit: { type: "timing", duration: reducedMotion ? 0 : 220 },
      }}
    />
  );
}
