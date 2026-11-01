import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Circle, Path } from "react-native-svg";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";

/** Two halves of one shared space open to reveal the RoomSplit identity. */
export function SplashCurtains({
  progress,
  width,
  reducedMotion,
}: {
  progress: SharedValue<number>;
  width: number;
  reducedMotion: boolean;
}) {
  const panelWidth = Math.ceil(width / 2) + 1;
  const left = useAnimatedStyle(() => {
    const open = reducedMotion
      ? 1
      : Easing.inOut(Easing.cubic)(
          interpolate(
            progress.get(),
            [0.08, 0.32],
            [0, 1],
            Extrapolation.CLAMP,
          ),
        );
    return { transform: [{ translateX: -(panelWidth + 2) * open }] };
  });
  const right = useAnimatedStyle(() => {
    const open = reducedMotion
      ? 1
      : Easing.inOut(Easing.cubic)(
          interpolate(
            progress.get(),
            [0.08, 0.32],
            [0, 1],
            Extrapolation.CLAMP,
          ),
        );
    return { transform: [{ translateX: (panelWidth + 2) * open }] };
  });
  return (
    <View
      pointerEvents="none"
      style={styles.overlay}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Animated.View
        style={[styles.panel, { left: 0, width: panelWidth }, left]}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 200 860"
          preserveAspectRatio="none"
          style={StyleSheet.absoluteFill}
        >
          <Circle
            cx={-75}
            cy={270}
            r={240}
            stroke="#F4AD8F"
            strokeWidth={1}
            fill="none"
            opacity={0.3}
          />
          <Circle
            cx={-75}
            cy={270}
            r={215}
            stroke="#F4AD8F"
            strokeWidth={1}
            fill="none"
            opacity={0.18}
          />
          <Path
            d="M25 630L200 505M25 654L200 529"
            stroke="#F4AD8F"
            opacity={0.2}
          />
        </Svg>
        <View style={[styles.halfMark, { right: -33 }]}>
          <BrandMark size={66} color={colors.paper} accent="#F2BD9F" />
        </View>
        <BrandText
          weight="semibold"
          style={[styles.label, { right: 14, textAlign: "right" }]}
        >
          ROOM FOR
        </BrandText>
        <BrandText weight="medium" style={[styles.bottomLabel, { right: 16 }]}>
          A LITTLE LESS MATH.
        </BrandText>
      </Animated.View>
      <Animated.View
        style={[
          styles.panel,
          styles.rightPanel,
          { right: 0, width: panelWidth },
          right,
        ]}
      >
        <Svg
          width="100%"
          height="100%"
          viewBox="0 0 200 860"
          preserveAspectRatio="none"
          style={StyleSheet.absoluteFill}
        >
          <Circle
            cx={230}
            cy={590}
            r={240}
            stroke="#F4AD8F"
            strokeWidth={1}
            fill="none"
            opacity={0.3}
          />
          <Circle
            cx={230}
            cy={590}
            r={215}
            stroke="#F4AD8F"
            strokeWidth={1}
            fill="none"
            opacity={0.18}
          />
        </Svg>
        <View style={[styles.halfMark, { left: -33 }]}>
          <BrandMark size={66} color={colors.paper} accent="#F2BD9F" />
        </View>
        <BrandText weight="semibold" style={[styles.label, { left: 0 }]}>
          EVERYONE.
        </BrandText>
        <BrandText weight="medium" style={[styles.bottomLabel, { left: 16 }]}>
          A LOT MORE HOME.
        </BrandText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: { ...StyleSheet.absoluteFill, zIndex: 5, overflow: "hidden" },
  panel: {
    position: "absolute",
    top: 0,
    bottom: 0,
    backgroundColor: colors.orange,
    overflow: "hidden",
  },
  rightPanel: {
    backgroundColor: "#D24D2A",
    borderLeftWidth: 1,
    borderLeftColor: "#F5BEA326",
  },
  halfMark: { position: "absolute", top: "40%", marginTop: -33 },
  label: {
    position: "absolute",
    top: "40%",
    marginTop: 67,
    color: colors.paper,
    fontSize: 11,
    letterSpacing: 2.4,
  },
  bottomLabel: {
    position: "absolute",
    bottom: "13%",
    color: "#FFE7D8",
    fontSize: 7,
    letterSpacing: 1.1,
  },
});
