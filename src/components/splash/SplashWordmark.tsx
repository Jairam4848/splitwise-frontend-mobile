import { StyleSheet, View } from "react-native";
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from "react-native-reanimated";
import { BrandText } from "@/components/brand/BrandText";

function Letter({
  letter,
  index,
  fontSize,
  progress,
  reducedMotion,
}: {
  letter: string;
  index: number;
  fontSize: number;
  progress: SharedValue<number>;
  reducedMotion: boolean;
}) {
  const style = useAnimatedStyle(() => {
    const start = 0.37 + index * 0.014;
    const reveal = Easing.out(Easing.cubic)(
      interpolate(
        progress.get(),
        [start, start + 0.11],
        [0, 1],
        Extrapolation.CLAMP,
      ),
    );
    return {
      opacity: reveal,
      transform: [{ translateY: reducedMotion ? 0 : (1 - reveal) * 23 }],
    };
  });
  return (
    <Animated.View style={style}>
      <BrandText
        accessible={false}
        weight="displaySemibold"
        style={{ fontSize, lineHeight: 58, letterSpacing: -1.9 }}
      >
        {letter}
      </BrandText>
    </Animated.View>
  );
}

export function SplashWordmark({
  progress,
  reducedMotion,
  fontSize,
}: {
  progress: SharedValue<number>;
  reducedMotion: boolean;
  fontSize: number;
}) {
  return (
    <View
      style={styles.row}
      accessible
      accessibilityRole="header"
      accessibilityLabel="RoomSplit"
    >
      {Array.from("RoomSplit").map((letter, index) => (
        <Letter
          key={index}
          letter={letter}
          index={index}
          progress={progress}
          reducedMotion={reducedMotion}
          fontSize={fontSize}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center" },
});
