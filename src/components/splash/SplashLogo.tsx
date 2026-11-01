import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";

const tiles: {
  label: string;
  icon: BrandIconName;
  x: number;
  y: number;
  rotation: number;
  color: string;
  ink: string;
}[] = [
  {
    label: "Rent",
    icon: "home",
    x: -0.3,
    y: -0.23,
    rotation: -12,
    color: colors.orangeLight,
    ink: colors.orange,
  },
  {
    label: "Groceries",
    icon: "basket",
    x: 0.3,
    y: -0.07,
    rotation: 11,
    color: colors.sage,
    ink: colors.sageInk,
  },
  {
    label: "Bills",
    icon: "bolt",
    x: -0.15,
    y: 0.29,
    rotation: -7,
    color: colors.lilac,
    ink: colors.lilacInk,
  },
];

function ExpenseTile({
  tile,
  index,
  size,
  progress,
  reducedMotion,
}: {
  tile: (typeof tiles)[number];
  index: number;
  size: number;
  progress: SharedValue<number>;
  reducedMotion: boolean;
}) {
  const animatedStyle = useAnimatedStyle(() => {
    const p = progress.get();
    const enter = interpolate(
      p,
      [0.21 + index * 0.035, 0.34 + index * 0.035],
      [0, 1],
      Extrapolation.CLAMP,
    );
    const gather = Easing.inOut(Easing.cubic)(
      interpolate(
        p,
        [0.44 + index * 0.025, 0.67 + index * 0.025],
        [0, 1],
        Extrapolation.CLAMP,
      ),
    );
    return {
      opacity: reducedMotion
        ? 0
        : enter *
          (1 - interpolate(gather, [0.4, 0.9], [0, 1], Extrapolation.CLAMP)),
      transform: [
        { translateX: tile.x * size * (1 - gather) },
        { translateY: tile.y * size * (1 - gather) + (1 - enter) * 12 },
        { rotate: `${tile.rotation * (1 - gather)}deg` },
        { scale: interpolate(gather, [0, 1], [1, 0.55]) },
      ],
    };
  });
  return (
    <Animated.View
      style={[styles.tile, { backgroundColor: tile.color }, animatedStyle]}
    >
      <BrandIcon name={tile.icon} size={22} color={tile.ink} />
      <BrandText weight="semibold" style={{ fontSize: 12, color: tile.ink }}>
        {tile.label}
      </BrandText>
    </Animated.View>
  );
}

export function SplashLogo({
  progress,
  size,
  reducedMotion,
}: {
  progress: SharedValue<number>;
  size: number;
  reducedMotion: boolean;
}) {
  const markStyle = useAnimatedStyle(() => {
    const p = progress.get();
    const enter = Easing.out(Easing.cubic)(
      interpolate(p, [0.24, 0.4], [0, 1], Extrapolation.CLAMP),
    );
    return {
      opacity: enter,
      transform: [
        {
          scale: reducedMotion
            ? 1
            : interpolate(p, [0, 0.4, 0.67, 0.77, 1], [0.7, 0.9, 0.9, 1.06, 1]),
        },
        { rotate: reducedMotion ? "0deg" : `${(1 - enter) * -18}deg` },
      ],
    };
  });
  const orbitStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      progress.get(),
      [0, 0.18, 0.75, 1],
      [0, 1, 0.6, 0.4],
      Extrapolation.CLAMP,
    ),
    transform: [
      {
        rotate: `${reducedMotion ? 0 : interpolate(progress.get(), [0, 1], [-14, 8])}deg`,
      },
    ],
  }));
  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Animated.View style={[StyleSheet.absoluteFill, orbitStyle]}>
        <Svg width={size} height={size} viewBox="0 0 340 340">
          <Circle
            cx={170}
            cy={170}
            r={115}
            stroke="#E1D7C8"
            strokeWidth={1}
            fill="none"
            strokeDasharray="3 7"
          />
          <Ellipse
            cx={170}
            cy={170}
            rx={149}
            ry={106}
            stroke="#E8DFD2"
            strokeWidth={1}
            fill="none"
            transform="rotate(-38 170 170)"
          />
          <Circle cx={278} cy={132} r={4} fill={colors.orangeSoft} />
          <Circle cx={96} cy={260} r={3} fill="#C4CFBA" />
          <Path
            d="M76 80V92M70 86H82"
            stroke={colors.orangeSoft}
            strokeWidth={1.5}
          />
        </Svg>
      </Animated.View>
      {tiles.map((tile, index) => (
        <ExpenseTile
          key={tile.label}
          tile={tile}
          index={index}
          size={size}
          progress={progress}
          reducedMotion={reducedMotion}
        />
      ))}
      <Animated.View style={[styles.mark, markStyle]}>
        <BrandMark size={70} color={colors.paper} accent="#F3BEA6" />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  mark: {
    width: 104,
    height: 104,
    borderRadius: 31,
    backgroundColor: colors.orange,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#B84D29",
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.14,
    shadowRadius: 24,
    elevation: 5,
  },
  tile: {
    position: "absolute",
    left: "50%",
    top: "50%",
    marginLeft: -47,
    marginTop: -39,
    width: 94,
    height: 78,
    borderRadius: 18,
    padding: 14,
    gap: 7,
    borderWidth: 1,
    borderColor: "#FFFFFFA6",
  },
});
