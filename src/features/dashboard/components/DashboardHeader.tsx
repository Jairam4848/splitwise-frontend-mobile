import { Pressable, View, StyleSheet } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { BrandMark } from "@/components/brand/BrandMark";
import Animated from "react-native-reanimated";
import { dashboardEnter } from "../animations";
import { router } from "expo-router";
import { Avatar, IconButton } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";

type DashboardHeaderProps = {
  user: { name: string } | null;
  hasDueBills: boolean;
  onBills: () => void;
};

export function DashboardHeader({
  user,
  hasDueBills,
  onBills,
}: DashboardHeaderProps) {
  return (
    <Animated.View entering={dashboardEnter(0)} style={styles.header}>
      <View style={styles.headerBrand}>
        <BrandMark size={30} />
        <View>
          <BrandText weight="medium" style={styles.eyebrow}>
            YOUR SHARED SPACE
          </BrandText>
          <BrandText weight="displaySemibold" style={styles.greeting}>
            {user ? `Hey, ${user.name.split(" ")[0]}.` : "Hey, roomie."}
          </BrandText>
        </View>
      </View>
      <View style={styles.headerActions}>
        <IconButton icon="bell" label="View upcoming bills" onPress={onBills}>
          {hasDueBills ? <View style={styles.notificationDot} /> : null}
        </IconButton>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Your profile"
          onPress={() => router.push("/profile")}
          style={styles.profileButton}
        >
          <Avatar name={user?.name ?? "Roomie"} size={40} />
        </Pressable>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  headerBrand: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 8,
    letterSpacing: 1.8,
    color: colors.muted,
    marginBottom: 5,
  },
  greeting: { fontSize: 25, letterSpacing: -0.7 },
  headerActions: { flexDirection: "row", gap: 9, alignItems: "center" },
  profileButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.orange,
    position: "absolute",
    top: 9,
    right: 10,
  },
});
