import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { Pressable, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle, useReducedMotion, useSharedValue, withTiming,
} from "react-native-reanimated";

export function BrandButton({
  title, onPress, disabled = false,
}: {
  title: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  const scale = useSharedValue(1);
  const reducedMotion = useReducedMotion();
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));
  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={onPress}
        onPressIn={() =>
          scale.set(withTiming(reducedMotion ? 1 : 0.98, { duration: 100 }))
        }
        onPressOut={() => scale.set(withTiming(1, { duration: 160 }))}
        style={({ pressed }) => [
          styles.button,
          (disabled || pressed) && styles.pressed,
        ]}
      >
        <BrandText weight="semibold" style={styles.label}>
          {title}
        </BrandText>
        <View style={styles.arrow}>
          <BrandIcon name="arrow" color={colors.card} size={21} />
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.orangeInk,
    borderRadius: 12,
    paddingLeft: 23,
    paddingVertical: 8,
    paddingRight: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  pressed: { opacity: 0.8 },
  label: { color: colors.card, fontSize: 16 },
  arrow: {
    padding: 7,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF1F",
  },
});
