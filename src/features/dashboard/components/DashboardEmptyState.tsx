import { Pressable, View, StyleSheet } from "react-native";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandText } from "@/components/brand/BrandText";
import { BrandMark } from "@/components/brand/BrandMark";
import { Link, router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors } from "@/constants/colors";

export function DashboardEmptyState({
  onExploreSample,
}: {
  onExploreSample: () => void;
}) {
  return (
    <SafeAreaView style={styles.root} edges={["left", "right", "bottom"]}>
      <View style={styles.empty}>
        <BrandMark size={55} />
        <BrandText weight="displaySemibold" style={styles.emptyTitle}>
          Make room for{`\n`}a calmer month.
        </BrandText>
        <BrandText style={styles.description}>
          One place for the rent, the grocery runs, and everyone’s share. Start
          with your own room or explore a six-person sample.
        </BrandText>
        <BrandButton
          title="Create your first room"
          onPress={() => router.push("/rooms/create")}
        />
        <Pressable
          accessibilityRole="button"
          onPress={onExploreSample}
          style={styles.sampleButton}
        >
          <BrandText weight="semibold" style={styles.textLink}>
            Explore the sample dashboard →
          </BrandText>
        </Pressable>
        <Link href="/auth/signup" style={styles.textLink}>
          Back to sign-up
        </Link>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  empty: {
    flex: 1,
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    justifyContent: "center",
    gap: 24,
    padding: 28,
  },
  emptyTitle: { fontSize: 38, letterSpacing: -1.2, lineHeight: 44 },
  description: { fontSize: 12, lineHeight: 21, color: colors.muted },
  sampleButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
  },
  textLink: { fontSize: 12, color: colors.orangeInk },
});
