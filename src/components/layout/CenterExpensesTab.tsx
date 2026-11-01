import { useEffect } from "react";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  interpolateColor,
  ReduceMotion,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";

const easing = Easing.bezier(0.22, 1, 0.36, 1);

export function CenterExpensesTab({
  active,
  onPress,
}: {
  active: boolean;
  onPress: () => void;
}) {
  const selected = useSharedValue(active ? 1 : 0);
  const press = useSharedValue(0);
  const orbit = useSharedValue(active ? 170 : 0);
  const ripple = useSharedValue(1);
  useEffect(() => {
    selected.set(
      withTiming(active ? 1 : 0, {
        duration: 650,
        easing: Easing.inOut(Easing.quad),
        reduceMotion: ReduceMotion.System,
      }),
    );
    orbit.set(
      withTiming(active ? 170 : 0, {
        duration: 950,
        easing: Easing.inOut(Easing.cubic),
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [active, selected, orbit]);
  const orbStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      selected.get(),
      [0, 1],
      ["#302D42", "#7B62CC"],
    ),
    transform: [
      { translateY: -2 * selected.get() + press.get() },
      { scale: 1 + 0.02 * selected.get() - 0.07 * press.get() },
    ],
  }));
  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${orbit.get()}deg` }],
    opacity: 0.5 + 0.5 * selected.get(),
  }));
  const rippleStyle = useAnimatedStyle(() => ({
    opacity: 0.35 * (1 - ripple.get()),
    transform: [{ scale: 0.7 + 0.5 * ripple.get() }],
  }));
  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.5 + 0.4 * selected.get(),
    transform: [{ scale: 0.94 + 0.06 * selected.get() - 0.04 * press.get() }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel="Expenses"
      accessibilityState={{ selected: active }}
      onPress={() => {
        ripple.set(0);
        ripple.set(
          withTiming(1, {
            duration: 900,
            easing: Easing.out(Easing.cubic),
            reduceMotion: ReduceMotion.System,
          }),
        );
        onPress();
      }}
      onPressIn={() =>
        press.set(
          withTiming(1, {
            duration: 200,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      onPressOut={() =>
        press.set(
          withTiming(0, {
            duration: 550,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      style={styles.button}
    >
      <View style={styles.artwork}>
        <Animated.View pointerEvents="none" style={[styles.halo, haloStyle]} />
        <Animated.View
          pointerEvents="none"
          style={[styles.ripple, rippleStyle]}
        />
        <Animated.View pointerEvents="none" style={[styles.orbit, orbitStyle]}>
          <View style={styles.orbitDot} />
        </Animated.View>
        <Animated.View style={[styles.orb, orbStyle]}>
          <View pointerEvents="none" style={styles.highlight} />
          <BrandIcon
            name="receipt"
            size={23}
            color="#FFFFFF"
            strokeWidth={1.8}
          />
        </Animated.View>
      </View>
      <BrandText
        weight={active ? "semibold" : "medium"}
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
        style={[styles.label, active && styles.activeLabel]}
      >
        Expenses
      </BrandText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 72,
    minHeight: 90,
    alignItems: "center",
    justifyContent: "flex-end",
    paddingBottom: 4,
    gap: 2,
  },
  artwork: {
    width: 72,
    height: 71,
    alignItems: "center",
    justifyContent: "center",
  },
  halo: {
    position: "absolute",
    width: 62,
    height: 62,
    borderRadius: 34,
    backgroundColor: "#E8DFF9",
  },
  orb: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#FFFFFF40",
    boxShadow: "0px 5px 10px rgba(68, 45, 102, 0.22)",
  },
  ripple: {
    position: "absolute",
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: "#A38AD9",
    backgroundColor: "#D7C8F322",
  },
  orbit: {
    position: "absolute",
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 1.5,
    borderColor: "#E8E1F0",
    borderTopColor: "#9F83D8",
    borderRightColor: "#9F83D8",
  },
  orbitDot: {
    position: "absolute",
    top: -2.5,
    left: 30,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#9374D0",
  },
  highlight: {
    position: "absolute",
    top: 5,
    left: 10,
    width: 30,
    height: 17,
    borderRadius: 15,
    backgroundColor: "#FFFFFF0D",
  },
  label: { fontSize: 10, lineHeight: 15, color: "#7F798B" },
  activeLabel: { color: "#644BA9" },
});
