import { Pressable, View, StyleSheet } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import Animated from "react-native-reanimated";
import { dashboardEnter } from "../animations";
import { colors } from "@/constants/colors";

type DashboardQuickActionsProps = {
  onExpenses: () => void;
  onContribution: () => void;
  onMembers: () => void;
};

export function DashboardQuickActions({
  onExpenses,
  onContribution,
  onMembers,
}: DashboardQuickActionsProps) {
  const quickActions: {
    icon: BrandIconName;
    label: string;
    color: string;
    background: string;
    action: () => void;
  }[] = [
    {
      icon: "plus",
      label: "Add expense",
      color: colors.orangeInk,
      background: colors.orangeLight,
      action: onExpenses,
    },
    {
      icon: "wallet",
      label: "Contribution",
      color: colors.sageInk,
      background: colors.sage,
      action: onContribution,
    },
    {
      icon: "users",
      label: "Roommates",
      color: colors.lilacInk,
      background: colors.lilac,
      action: onMembers,
    },
  ];

  return (
    <Animated.View entering={dashboardEnter(150)} style={styles.quickActions}>
      {quickActions.map((action) => (
        <Pressable
          key={action.label}
          accessibilityRole="button"
          onPress={action.action}
          style={styles.quickAction}
        >
          <View
            style={[styles.quickIcon, { backgroundColor: action.background }]}
          >
            <BrandIcon name={action.icon} color={action.color} size={22} />
          </View>
          <BrandText weight="medium" style={styles.quickLabel}>
            {action.label}
          </BrandText>
        </Pressable>
      ))}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  quickActions: { flexDirection: "row", gap: 10, paddingVertical: 2 },
  quickAction: {
    flex: 1,
    alignItems: "center",
    gap: 9,
    paddingVertical: 3,
    minHeight: 70,
  },
  quickIcon: {
    width: 47,
    height: 47,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: { fontSize: 10 },
});
