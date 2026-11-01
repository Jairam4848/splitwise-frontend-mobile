import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import type { BottomTab } from "@/types/navigation";
import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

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
  const nav: {
    label: string;
    icon: BrandIconName;
    action: () => void;
    active?: boolean;
  }[] = [
    {
      label: "Home",
      icon: "home",
      active: activeTab === "Home",
      action: () => {
        onHome();
      },
    },
    {
      label: "Rooms",
      icon: "users",
      active: activeTab === "Rooms",
      action: () => router.navigate("/rooms"),
    },
    {
      label: "Expenses",
      icon: "receipt",
      active: activeTab === "Expenses",
      action: onExpenses,
    },
    {
      label: "Settle",
      icon: "wallet",
      active: activeTab === "Settle",
      action: onSettle,
    },
    {
      label: "You",
      icon: "user",
      active: activeTab === "You",
      action: () => router.navigate("/profile"),
    },
  ];
  return (
    <SafeAreaView edges={["bottom"]} style={styles.dockOuter}>
      <View style={styles.dock}>
        {nav.map((item) => (
          <Pressable
            key={item.label}
            accessibilityRole="button"
            accessibilityState={{ selected: !!item.active }}
            onPress={item.action}
            style={styles.navItem}
          >
            <View style={[styles.navIcon, item.active && styles.activeNav]}>
              <BrandIcon
                name={item.icon}
                size={21}
                color={item.active ? colors.orangeInk : colors.muted}
              />
            </View>
            <BrandText
              weight={item.active ? "semibold" : "regular"}
              style={[
                styles.navLabel,
                item.active && { color: colors.orangeInk },
              ]}
            >
              {item.label}
            </BrandText>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  dockOuter: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.card,
  },
  dock: {
    flexDirection: "row",
    width: "100%",
    maxWidth: 650,
    alignSelf: "center",
    paddingTop: 7,
    paddingBottom: 5,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    minHeight: 57,
  },
  navIcon: {
    width: 39,
    height: 29,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  activeNav: { backgroundColor: colors.orangeLight },
  navLabel: { fontSize: 9, color: colors.muted },
});
