import { router } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import type { Room } from "@/types/room";

export function RoomSettingsLinks({ room }: { room: Room }) {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <View style={styles.icon}>
          <BrandIcon name="wallet" color="#76648D" />
        </View>
        <View style={styles.copy}>
          <BrandText weight="medium" style={styles.title}>
            Room currency
          </BrandText>
          <BrandText style={styles.detail}>
            Fixed to keep shared balances consistent
          </BrandText>
        </View>
        <BrandText weight="semibold" style={styles.badge}>
          {room.currency}
        </BrandText>
      </View>
      <View style={styles.divider} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Manage roommates"
        onPress={() =>
          router.navigate({
            pathname: "/rooms/[roomId]/members",
            params: { roomId: room.id },
          })
        }
        style={({ pressed }) => [styles.row, pressed && { opacity: 0.6 }]}
      >
        <View style={styles.icon}>
          <BrandIcon name="users" color="#76648D" />
        </View>
        <View style={styles.copy}>
          <BrandText weight="medium" style={styles.title}>
            Roommates
          </BrandText>
          <BrandText style={styles.detail}>
            View your people or add someone new
          </BrandText>
        </View>
        <BrandIcon name="chevron" size={16} color="#93879A" />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: "#E9E0ED",
    borderRadius: 18,
    backgroundColor: "#FFFDFA",
    paddingHorizontal: 12,
  },
  row: {
    minHeight: 76,
    paddingVertical: 13,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  icon: {
    width: 35,
    height: 38,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: "#F0EBF5",
  },
  copy: { flex: 1, gap: 5 },
  title: { fontSize: 13 },
  detail: { fontSize: 10, lineHeight: 15, color: "#8B8092" },
  badge: {
    fontSize: 10,
    color: "#76648D",
    backgroundColor: "#F0EBF5",
    borderRadius: 7,
    padding: 7,
  },
  divider: { height: 1, backgroundColor: "#EDE5F0", marginLeft: 45 },
});
