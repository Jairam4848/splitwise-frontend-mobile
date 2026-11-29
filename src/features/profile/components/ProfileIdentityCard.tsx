import { StyleSheet, View } from "react-native";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { Avatar } from "@/components/dashboard/DashboardUI";
import type { User } from "@/types/user";

export function ProfileIdentityCard({ user }: { user: User | null }) {
  return (
    <View style={styles.card}>
      <View style={styles.top}>
        <View style={styles.avatar}>
          <Avatar name={user?.name ?? "Roomie"} size={64} />
        </View>
        <View style={styles.copy}>
          <BrandText weight="displaySemibold" style={styles.name}>
            {user?.name ?? "Hey, roomie."}
          </BrandText>
          <BrandText style={styles.email}>
            {user?.email ?? "A little less math. More living together."}
          </BrandText>
          <View style={styles.badge}>
            <BrandIcon
              name={user ? "user" : "spark"}
              size={12}
              color="#76648D"
            />
            <BrandText weight="medium" style={styles.badgeText}>
              {user ? "Your account" : "Exploring locally"}
            </BrandText>
          </View>
        </View>
      </View>
      <View style={styles.bottom}>
        <BrandIcon name="home" size={15} color="#8C789B" />
        <BrandText style={styles.caption}>
          Your people. Your place. All sorted.
        </BrandText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#EDE5F3",
    borderWidth: 1,
    borderColor: "#DFD2E9",
    borderRadius: 24,
    padding: 17,
    gap: 16,
  },
  top: { flexDirection: "row", alignItems: "center", gap: 13 },
  avatar: { padding: 4, backgroundColor: "#FFFDFA", borderRadius: 38 },
  copy: { flex: 1, minWidth: 0, gap: 6 },
  name: { fontSize: 22, lineHeight: 28, letterSpacing: -0.5, color: "#584667" },
  email: { fontSize: 11, lineHeight: 18, color: "#877293" },
  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingVertical: 5,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: "#FFFDFA99",
  },
  badgeText: { fontSize: 9, color: "#76648D" },
  bottom: {
    borderTopWidth: 1,
    borderTopColor: "#DCD0E5",
    paddingTop: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  caption: { fontSize: 10, color: "#8C789B", flexShrink: 1 },
});
