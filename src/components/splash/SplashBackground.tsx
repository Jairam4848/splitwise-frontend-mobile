import { StyleSheet, View } from "react-native";
import Svg, { Circle, Ellipse, Path } from "react-native-svg";
import { colors } from "@/constants/colors";

export function SplashBackground() {
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg
        width="100%"
        height="100%"
        viewBox="0 0 400 860"
        preserveAspectRatio="xMidYMid slice"
      >
        <Ellipse
          cx={370}
          cy={115}
          rx={183}
          ry={190}
          fill="#F1E9DE"
          opacity={0.55}
        />
        <Circle cx={-30} cy={750} r={160} fill="#EFE5D8" opacity={0.4} />
        <Path
          d="M-70 675C80 540 292 750 466 530M-70 690C80 555 292 765 466 545"
          stroke={colors.line}
          strokeWidth={1}
          fill="none"
        />
        <Path
          d="M310 -20C235 95 455 200 325 322"
          stroke="#E5DCCF"
          strokeWidth={1}
          fill="none"
        />
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2, 3].map((column) => (
            <Circle
              key={`${row}-${column}`}
              cx={28 + column * 9}
              cy={205 + row * 9}
              r={1}
              fill="#C8BEAE"
              opacity={0.55}
            />
          )),
        )}
        <Path d="M350 660V674M343 667H357" stroke="#D2C7B6" strokeWidth={1.2} />
      </Svg>
    </View>
  );
}
