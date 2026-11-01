import { Pressable, View, StyleSheet } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/colors";

type DashboardNavigationProps = {
  onHome: () => void;
  onExpenses: () => void;
  onSettle: () => void;
};

export function DashboardNavigation({
  onHome,
  onExpenses,
  onSettle,
}: DashboardNavigationProps) {
  const nav: {
    label: string;
    icon: BrandIconName;
    action: () => void;
    active?: boolean;
  }[] = [
    {
      label: "Home",
      icon: "home",
      active: true,
      action: () => {
        onHome();
      },
    },
    { label: "Rooms", icon: "users", action: () => router.push("/rooms") },
    { label: "Expenses", icon: "receipt", action: onExpenses },
    { label: "Settle", icon: "wallet", action: onSettle },
    { label: "You", icon: "user", action: () => router.push("/profile") },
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
