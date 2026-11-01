import { Link } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import { colors } from "@/constants/colors";
import type { Room } from "@/types/room";

export function RoomListCard({
  room,
  selected,
}: {
  room: Room;
  selected: boolean;
}) {
  return (
    <Link
      href={{ pathname: "/rooms/[roomId]", params: { roomId: room.id } }}
      asChild
    >
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Open ${room.name}, ${room.members.length} members, ${room.currency}`}
        style={({ pressed }) => [styles.card, pressed && { opacity: 0.7 }]}
      >
        <View style={styles.top}>
          <View style={styles.icon}>
            <BrandIcon name="home" size={22} color={colors.orangeInk} />
          </View>
          <View style={styles.copy}>
            {selected ? (
              <BrandText weight="semibold" style={styles.selected}>
                CURRENT ROOM
              </BrandText>
            ) : null}
            <BrandText
              weight="displaySemibold"
              style={styles.title}
              numberOfLines={2}
            >
              {room.name}
            </BrandText>
            <BrandText style={styles.detail}>
              {room.members.length}{" "}
              {room.members.length === 1 ? "member" : "members"} ·{" "}
              {room.currency}
            </BrandText>
          </View>
          <BrandIcon name="chevron" size={17} color={colors.muted} />
        </View>
        <View style={styles.bottom}>
          <View style={styles.avatars}>
            {room.members.slice(0, 4).map((member, index) => (
              <Avatar
                key={member.id}
                name={member.name}
                index={index}
                size={29}
              />
            ))}
            {room.members.length > 4 ? (
              <BrandText style={styles.extra}>
                +{room.members.length - 4}
              </BrandText>
            ) : null}
          </View>
          <BrandText weight="medium" style={styles.open}>
            View room
          </BrandText>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 21,
    padding: 18,
    gap: 18,
  },
  top: { flexDirection: "row", alignItems: "center", gap: 12 },
  icon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    backgroundColor: colors.orangeLight,
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, minWidth: 0, gap: 5 },
  title: { fontSize: 20, letterSpacing: -0.4 },
  detail: { fontSize: 11, lineHeight: 17, color: colors.muted },
  selected: { fontSize: 8, letterSpacing: 1.1, color: colors.sageInk },
  bottom: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: 10,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  avatars: { flexDirection: "row", alignItems: "center", gap: 5 },
  extra: { fontSize: 10, color: colors.muted, paddingLeft: 3 },
  open: { fontSize: 11, color: colors.orangeInk },
});
