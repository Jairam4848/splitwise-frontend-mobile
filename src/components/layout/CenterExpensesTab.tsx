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
  useEffect(() => {
    selected.set(
      withTiming(active ? 1 : 0, {
        duration: 540,
        easing,
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [active, selected]);
  const diamondStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      selected.get(),
      [0, 1],
      ["#302945", "#7B62CC"],
    ),
    transform: [
      { translateY: -2 * selected.get() },
      { rotate: `${45 + 4 * selected.get() + 3 * press.get()}deg` },
      { scale: 1 - 0.08 * press.get() },
    ],
  }));
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${-45 - 4 * selected.get() - 3 * press.get()}deg` }],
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
      onPress={onPress}
      onPressIn={() =>
        press.set(
          withTiming(1, {
            duration: 160,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      onPressOut={() =>
        press.set(
          withTiming(0, {
            duration: 420,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      style={styles.button}
    >
      <View style={styles.artwork}>
        <Animated.View pointerEvents="none" style={[styles.halo, haloStyle]} />
        <Animated.View style={[styles.diamond, diamondStyle]}>
          <View pointerEvents="none" style={styles.highlight} />
          <Animated.View style={iconStyle}>
            <BrandIcon
              name="receipt"
              size={23}
              color="#FFFFFF"
              strokeWidth={1.8}
            />
          </Animated.View>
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
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#E8DFF9",
    borderWidth: 1,
    borderColor: "#D5C5EE",
  },
  diamond: {
    width: 48,
    height: 48,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#9D87C5",
    boxShadow: "0px 5px 10px rgba(68, 45, 102, 0.22)",
  },
  highlight: {
    position: "absolute",
    top: 5,
    left: 12,
    width: 21,
    height: 1,
    borderRadius: 1,
    backgroundColor: "#FFFFFF55",
  },
  label: { fontSize: 10, lineHeight: 15, color: "#7F798B" },
  activeLabel: { color: "#644BA9" },
});
