import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";
import type { BrandIconName } from "@/components/brand/BrandIcon";
import type { BottomTab } from "@/types/navigation";
import { BottomNavigationItem } from "./BottomNavigationItem";

type BottomNavigationProps = {
  activeTab?: BottomTab;
  onHome: () => void;
  onExpenses: () => void;
  onSettle: () => void;
};

export function BottomNavigation({
  activeTab = "Home",
  onHome,
  onExpenses,
  onSettle,
}: BottomNavigationProps) {
  const items: { label: BottomTab; icon: BrandIconName; action: () => void }[] =
    [
      { label: "Home", icon: "home", action: onHome },
      {
        label: "Rooms",
        icon: "users",
        action: () => router.navigate("/rooms"),
      },
      { label: "Expenses", icon: "receipt", action: onExpenses },
      { label: "Settle", icon: "wallet", action: onSettle },
      { label: "You", icon: "user", action: () => router.navigate("/profile") },
    ];
  const activeIndex = items.findIndex((item) => item.label === activeTab);
  const position = useSharedValue(activeIndex);
  const railWidth = useSharedValue(0);
  useEffect(() => {
    position.set(
      withTiming(activeIndex, {
        duration: 520,
        easing: Easing.bezier(0.22, 1, 0.36, 1),
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [activeIndex, position]);
  const selectionStyle = useAnimatedStyle(() => ({
    width: Math.max(0, railWidth.get() / 5 - 4),
    opacity: railWidth.get() > 0 ? 1 : 0,
    transform: [{ translateX: (position.get() * railWidth.get()) / 5 + 2 }],
  }));
  return (
    <SafeAreaView edges={["bottom", "left", "right"]} style={styles.safeArea}>
      <View style={styles.margin}>
        <View style={styles.dock}>
          <View
            accessibilityRole="tablist"
            style={styles.rail}
            onLayout={(event) => railWidth.set(event.nativeEvent.layout.width)}
          >
            <Animated.View
              pointerEvents="none"
              style={[styles.selection, selectionStyle]}
            />
            {items.map((item) => (
              <BottomNavigationItem
                key={item.label}
                label={item.label}
                icon={item.icon}
                active={activeTab === item.label}
                onPress={item.action}
              />
            ))}
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: "#F8F5EF" },
  margin: { paddingHorizontal: 14, paddingTop: 10, paddingBottom: 10 },
  dock: {
    width: "100%",
    maxWidth: 500,
    alignSelf: "center",
    padding: 7,
    borderRadius: 25,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#ECE8E0",
    boxShadow: "0px 5px 22px rgba(84, 62, 38, 0.09)",
  },
  rail: { flexDirection: "row", alignItems: "center", minHeight: 66 },
  selection: {
    position: "absolute",
    top: 2,
    bottom: 2,
    left: 0,
    backgroundColor: "#FFF0E6",
    borderWidth: 1,
    borderColor: "#F8DECC",
    borderRadius: 18,
  },
});
