import { StyleSheet, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from "react-native-reanimated";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { SplashBackground } from "@/components/splash/SplashBackground";
import { SplashCurtains } from "@/components/splash/SplashCurtains";
import { SplashLogo } from "@/components/splash/SplashLogo";
import { SplashWordmark } from "@/components/splash/SplashWordmark";
import { useSplashTimeline } from "@/components/splash/useSplashTimeline";
import { colors } from "@/constants/colors";

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const { width, height } = useWindowDimensions();
  const compact = height < 700;
  const { progress, opacity, phase, reducedMotion } =
    useSplashTimeline(onComplete);
  const stageSize = Math.min(width - 36, height * (compact ? 0.34 : 0.4), 360);
  const fade = useAnimatedStyle(() => ({ opacity: opacity.get() }));
  const title = useAnimatedStyle(() => ({
    opacity: interpolate(
      progress.get(),
      [0.56, 0.69],
      [0, 1],
      Extrapolation.CLAMP,
    ),
    transform: [
      {
        translateY: reducedMotion
          ? 0
          : interpolate(
              progress.get(),
              [0.56, 0.69],
              [18, 0],
              Extrapolation.CLAMP,
            ),
      },
    ],
  }));
  const tagline = useAnimatedStyle(() => ({
    opacity: interpolate(
      progress.get(),
      [0.68, 0.79],
      [0, 1],
      Extrapolation.CLAMP,
    ),
    transform: [
      {
        translateY: reducedMotion
          ? 0
          : interpolate(
              progress.get(),
              [0.68, 0.79],
              [9, 0],
              Extrapolation.CLAMP,
            ),
      },
    ],
  }));
  const loading = useAnimatedStyle(() => ({
    transform: [{ scaleX: progress.get() }],
  }));

  return (
    <View style={styles.root}>
      <Animated.View style={[styles.root, fade]}>
        <SplashBackground />
        <SafeAreaView style={styles.safe}>
          <View style={[styles.top, compact && { paddingTop: 12 }]}>
            <BrandText weight="semibold" style={styles.eyebrow}>
              A LITTLE MORE{`\n`}TOGETHER.
            </BrandText>
            <View style={styles.smallMark}>
              <BrandIcon name="spark" size={20} color={colors.orange} />
            </View>
          </View>
          <View
            style={[styles.center, compact && { paddingBottom: 10 }]}
            accessibilityLabel="RoomSplit Wise. Share smart. Live easy."
            accessibilityRole="header"
          >
            <SplashLogo
              progress={progress}
              size={stageSize}
              reducedMotion={reducedMotion}
            />
            <View style={styles.brand}>
              <SplashWordmark
                progress={progress}
                reducedMotion={reducedMotion}
                fontSize={width < 360 ? 39 : 46}
              />
              <Animated.View style={[styles.wiseRow, title]}>
                <View style={styles.rule} />
                <BrandText weight="display" style={styles.wise}>
                  Wise
                </BrandText>
                <View style={styles.rule} />
              </Animated.View>
            </View>
            <Animated.View style={tagline}>
              <BrandText style={styles.tagline}>
                Share smart. Live easy.
              </BrandText>
            </Animated.View>
          </View>
          <View
            style={[styles.bottom, compact && { gap: 12, paddingBottom: 10 }]}
          >
            <View style={styles.track}>
              <Animated.View style={[styles.progress, loading]} />
            </View>
            <BrandText
              weight="medium"
              style={styles.footer}
              accessibilityLabel={
                phase === "completed" || phase === "transitioning"
                  ? "Ready"
                  : "Getting things together"
              }
            >
              SHARED LIVING. SIMPLIFIED.
            </BrandText>
            <View style={[styles.bottomNote, compact && { marginTop: 6 }]}>
              <View style={styles.dot} />
              <BrandText style={styles.note}>
                A space for everyone. A share for everything.
              </BrandText>
            </View>
          </View>
        </SafeAreaView>
        <SplashCurtains
          progress={progress}
          width={width}
          reducedMotion={reducedMotion}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  safe: {
    flex: 1,
    paddingHorizontal: 28,
    maxWidth: 560,
    width: "100%",
    alignSelf: "center",
  },
  top: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingTop: 24,
  },
  eyebrow: {
    fontSize: 10,
    lineHeight: 16,
    letterSpacing: 2.3,
    color: "#898071",
  },
  smallMark: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: "#DDD2C1",
    alignItems: "center",
    justifyContent: "center",
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingBottom: 30,
  },
  brand: { alignItems: "center", marginTop: -8 },
  wiseRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    marginTop: 1,
  },
  wise: {
    fontSize: 23,
    color: colors.orange,
    letterSpacing: 4.5,
    paddingLeft: 4.5,
  },
  rule: { width: 24, height: 1, backgroundColor: "#D7C6B4" },
  tagline: {
    fontSize: 15,
    marginTop: 18,
    color: colors.muted,
    letterSpacing: 0.1,
  },
  bottom: { alignItems: "center", gap: 17, paddingBottom: 23 },
  track: {
    width: 74,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#E7DDD0",
    overflow: "hidden",
  },
  progress: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: colors.orange,
    borderRadius: 2,
    transformOrigin: "left",
  },
  footer: { fontSize: 9, letterSpacing: 2.1, color: "#82796C" },
  bottomNote: {
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: colors.orange },
  note: { fontSize: 10, color: "#948B7D" },
});
