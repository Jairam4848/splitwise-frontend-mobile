import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";

const tools: {
  section: "expenses" | "members" | "payments" | "reports";
  title: string;
  icon: BrandIconName;
  fill: string;
  ink: string;
}[] = [
  {
    section: "expenses",
    title: "Expenses",
    icon: "receipt",
    fill: "#F6E8DF",
    ink: "#B15B36",
  },
  {
    section: "members",
    title: "Roommates",
    icon: "users",
    fill: "#E6ECDF",
    ink: "#49674A",
  },
  {
    section: "payments",
    title: "Payments",
    icon: "wallet",
    fill: "#EBE7F4",
    ink: "#76618D",
  },
  {
    section: "reports",
    title: "Reports",
    icon: "chart",
    fill: "#E4EDF2",
    ink: "#4A7183",
  },
];

export function RoomTools({ roomId }: { roomId: string }) {
  return (
    <View style={styles.row}>
      {tools.map((tool) => (
        <Pressable
          key={tool.section}
          accessibilityRole="button"
          onPress={() =>
            router.push({
              pathname: `/rooms/[roomId]/${tool.section}`,
              params: { roomId },
            })
          }
          style={({ pressed }) => [styles.action, pressed && { opacity: 0.6 }]}
        >
          <View style={[styles.icon, { backgroundColor: tool.fill }]}>
            <BrandIcon name={tool.icon} size={22} color={tool.ink} />
          </View>
          <BrandText weight="medium" style={styles.title}>
            {tool.title}
          </BrandText>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    gap: 4,
    justifyContent: "space-between",
    paddingVertical: 2,
  },
  action: {
    flex: 1,
    minHeight: 78,
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  title: { fontSize: 10, textAlign: "center", color: "#424D45" },
});
