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
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import type { BottomTab } from "@/types/navigation";

const easing = Easing.bezier(0.22, 1, 0.36, 1);

export function BottomNavigationItem({
  label,
  icon,
  active,
  onPress,
}: {
  label: BottomTab;
  icon: BrandIconName;
  active: boolean;
  onPress: () => void;
}) {
  const selected = useSharedValue(active ? 1 : 0);
  const scale = useSharedValue(1);
  useEffect(() => {
    selected.set(
      withTiming(active ? 1 : 0, {
        duration: 460,
        easing,
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [active, selected]);

  const iconStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      selected.get(),
      [0, 1],
      ["#FFFFFF00", "#C95532"],
    ),
    transform: [
      { translateY: -4 * selected.get() },
      { scale: scale.get() * (1 + 0.04 * selected.get()) },
    ],
  }));
  const inactiveStyle = useAnimatedStyle(() => ({
    opacity: 1 - selected.get(),
  }));
  const activeStyle = useAnimatedStyle(() => ({ opacity: selected.get() }));
  const labelStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -2 * selected.get() }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      onPressIn={() =>
        scale.set(
          withTiming(0.91, {
            duration: 130,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      onPressOut={() =>
        scale.set(
          withTiming(1, {
            duration: 340,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      style={styles.button}
    >
      <Animated.View style={[styles.icon, iconStyle]}>
        <View style={styles.iconCanvas}>
          <Animated.View style={[styles.layer, inactiveStyle]}>
            <BrandIcon
              name={icon}
              size={21}
              color="#7C827A"
              strokeWidth={1.7}
            />
          </Animated.View>
          <Animated.View style={[styles.layer, activeStyle]}>
            <BrandIcon
              name={icon}
              size={21}
              color="#FFFFFF"
              strokeWidth={1.9}
            />
          </Animated.View>
        </View>
      </Animated.View>
      <Animated.View style={labelStyle}>
        <BrandText
          weight={active ? "semibold" : "medium"}
          numberOfLines={1}
          maxFontSizeMultiplier={1.3}
          style={[styles.label, active && styles.activeLabel]}
        >
          {label}
        </BrandText>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    minWidth: 44,
    minHeight: 64,
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
    paddingVertical: 5,
  },
  icon: {
    width: 38,
    height: 35,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
  },
  iconCanvas: { width: 21, height: 21 },
  layer: { position: "absolute", left: 0, top: 0 },
  label: { fontSize: 10, lineHeight: 15, color: "#72786D" },
  activeLabel: { color: "#AF472A" },
});
