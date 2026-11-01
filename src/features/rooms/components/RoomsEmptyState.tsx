import { Pressable, StyleSheet, View } from "react-native";
import { router } from "expo-router";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { loadSampleRoom } from "@/features/dashboard/sample";

export function RoomsEmptyState() {
  return (
    <View style={styles.card}>
      <View style={styles.illustration}>
        <View style={styles.smallIcon}>
          <BrandIcon name="basket" size={23} color={colors.sageInk} />
        </View>
        <View style={styles.home}>
          <BrandIcon
            name="home"
            size={43}
            color={colors.orangeInk}
            strokeWidth={1.5}
          />
        </View>
        <View style={[styles.smallIcon, styles.people]}>
          <BrandIcon name="users" size={23} color={colors.lilacInk} />
        </View>
      </View>
      <BrandText
        accessibilityRole="header"
        weight="displaySemibold"
        style={styles.title}
      >
        Good things start{"\n"}with a shared space.
      </BrandText>
      <BrandText style={styles.description}>
        Give your home, trip, or everyday group a place to keep expenses fair
        and simple.
      </BrandText>
      <View style={styles.actions}>
        <BrandButton
          title="Create your first room"
          onPress={() => router.push("/rooms/create")}
        />
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            const roomId = loadSampleRoom();
            router.push({ pathname: "/rooms/[roomId]", params: { roomId } });
          }}
          style={({ pressed }) => [styles.sample, pressed && { opacity: 0.65 }]}
        >
          <BrandText weight="medium" style={styles.sampleText}>
            Explore a sample room
          </BrandText>
          <BrandIcon name="arrow" size={17} color={colors.orangeInk} />
        </Pressable>
      </View>
      <View style={styles.note}>
        <BrandIcon name="check" size={14} color={colors.sageInk} />
        <BrandText style={styles.noteText}>
          One room. Everyone on the same page.
        </BrandText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 26,
    padding: 22,
    alignItems: "center",
    gap: 18,
  },
  illustration: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    gap: 10,
  },
  home: {
    width: 90,
    height: 100,
    backgroundColor: colors.orangeLight,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-6deg" }],
  },
  smallIcon: {
    width: 46,
    height: 50,
    backgroundColor: colors.sage,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 30,
    transform: [{ rotate: "-10deg" }],
  },
  people: {
    backgroundColor: colors.lilac,
    marginTop: -25,
    transform: [{ rotate: "10deg" }],
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    letterSpacing: -0.7,
    textAlign: "center",
  },
  description: {
    maxWidth: 330,
    fontSize: 13,
    lineHeight: 21,
    textAlign: "center",
    color: colors.muted,
  },
  actions: { alignSelf: "stretch", gap: 8, marginTop: 4 },
  sample: {
    minHeight: 44,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  sampleText: { fontSize: 12, color: colors.orangeInk },
  note: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: colors.line,
    paddingTop: 16,
    alignSelf: "stretch",
  },
  noteText: {
    flexShrink: 1,
    fontSize: 10,
    lineHeight: 16,
    color: colors.sageInk,
  },
});
