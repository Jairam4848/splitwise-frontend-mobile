import { router } from "expo-router";
import { StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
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
  return (
    <SafeAreaView edges={["bottom", "left", "right"]} style={styles.safeArea}>
      <View accessibilityRole="tablist" style={styles.navigation}>
        <View style={styles.group}>
          <BottomNavigationItem
            label="Home"
            icon="home"
            active={activeTab === "Home"}
            onPress={onHome}
          />
          <BottomNavigationItem
            label="Rooms"
            icon="users"
            active={activeTab === "Rooms"}
            onPress={() => router.navigate("/rooms")}
          />
        </View>
        <View style={styles.center}>
          <BottomNavigationItem
            label="Expenses"
            icon="receipt"
            active={activeTab === "Expenses"}
            onPress={onExpenses}
            prominent
          />
        </View>
        <View style={styles.group}>
          <BottomNavigationItem
            label="Settle"
            icon="wallet"
            active={activeTab === "Settle"}
            onPress={onSettle}
          />
          <BottomNavigationItem
            label="You"
            icon="user"
            active={activeTab === "You"}
            onPress={() => router.navigate("/profile")}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: "#F8F5EF" },
  navigation: {
    width: "100%",
    maxWidth: 510,
    alignSelf: "center",
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10,
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  group: {
    flex: 1,
    minWidth: 92,
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 23,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#EAE7F0",
    paddingHorizontal: 3,
    boxShadow: "0px 4px 16px rgba(49, 41, 78, 0.06)",
  },
  center: { width: 72, alignItems: "center", justifyContent: "flex-end" },
});
