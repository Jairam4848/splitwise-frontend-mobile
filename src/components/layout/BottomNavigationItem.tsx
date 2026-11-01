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
  prominent = false,
}: {
  label: BottomTab;
  icon: BrandIconName;
  active: boolean;
  onPress: () => void;
  prominent?: boolean;
}) {
  const selected = useSharedValue(active ? 1 : 0);
  const scale = useSharedValue(1);
  useEffect(() => {
    selected.set(
      withTiming(active ? 1 : 0, {
        duration: 520,
        easing,
        reduceMotion: ReduceMotion.System,
      }),
    );
  }, [active, selected]);

  const iconStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      selected.get(),
      [0, 1],
      prominent ? ["#27243C", "#7360CB"] : ["#F0ECFA00", "#F0ECFA"],
    ),
    transform: [{ translateY: -3 * selected.get() }, { scale: scale.get() }],
  }));
  const inactiveStyle = useAnimatedStyle(() => ({
    opacity: 1 - selected.get(),
  }));
  const activeStyle = useAnimatedStyle(() => ({ opacity: selected.get() }));
  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: selected.get(),
    transform: [{ scaleX: 0.25 + 0.75 * selected.get() }],
  }));
  const ringStyle = useAnimatedStyle(() => ({
    borderColor: interpolateColor(
      selected.get(),
      [0, 1],
      ["#E8E3F2", "#C9BDF0"],
    ),
    transform: [{ translateY: -3 * selected.get() }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected: active }}
      onPress={onPress}
      onPressIn={() =>
        scale.set(
          withTiming(0.92, {
            duration: 140,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      onPressOut={() =>
        scale.set(
          withTiming(1, {
            duration: 360,
            easing,
            reduceMotion: ReduceMotion.System,
          }),
        )
      }
      style={[styles.button, prominent && styles.prominentButton]}
    >
      {prominent ? (
        <Animated.View pointerEvents="none" style={[styles.ring, ringStyle]} />
      ) : null}
      <Animated.View
        style={[styles.icon, prominent && styles.prominentIcon, iconStyle]}
      >
        <View style={styles.iconCanvas}>
          <Animated.View style={[styles.layer, inactiveStyle]}>
            <BrandIcon
              name={icon}
              size={22}
              color={prominent ? "#E3DAFF" : "#888391"}
              strokeWidth={1.7}
            />
          </Animated.View>
          <Animated.View style={[styles.layer, activeStyle]}>
            <BrandIcon
              name={icon}
              size={22}
              color={prominent ? "#FFFFFF" : "#6A53B3"}
              strokeWidth={2}
            />
          </Animated.View>
        </View>
      </Animated.View>
      <BrandText
        weight={active ? "semibold" : "medium"}
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
        style={[styles.label, active && styles.activeLabel]}
      >
        {label}
      </BrandText>
      {!prominent ? (
        <Animated.View
          pointerEvents="none"
          style={[styles.indicator, indicatorStyle]}
        />
      ) : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flex: 1,
    minWidth: 44,
    minHeight: 68,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    paddingTop: 5,
    paddingBottom: 8,
  },
  prominentButton: {
    flex: 0,
    width: 72,
    minHeight: 85,
    paddingBottom: 4,
    gap: 8,
  },
  icon: {
    width: 36,
    height: 34,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  prominentIcon: {
    width: 54,
    height: 54,
    borderRadius: 20,
    boxShadow: "0px 5px 12px rgba(75, 55, 124, 0.18)",
  },
  ring: {
    position: "absolute",
    top: 1,
    width: 66,
    height: 66,
    borderRadius: 25,
    borderWidth: 1.5,
    backgroundColor: "#F8F5EF",
  },
  iconCanvas: { width: 22, height: 22 },
  layer: { position: "absolute", left: 0, top: 0 },
  label: { fontSize: 10, lineHeight: 15, color: "#7F798B" },
  activeLabel: { color: "#644BA9" },
  indicator: {
    position: "absolute",
    bottom: 5,
    width: 12,
    height: 3,
    borderRadius: 2,
    backgroundColor: "#8B74D1",
  },
});
