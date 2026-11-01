import { View } from "react-native";
import Svg, { Path } from "react-native-svg";
import { colors } from "@/constants/colors";

/** Four individual rooms, brought together around one shared space. */
export function BrandMark({
  size = 40,
  color = colors.orange,
  accent = colors.orangeSoft,
}: {
  size?: number;
  color?: string;
  accent?: string;
}) {
  return (
    <View
      style={{ width: size, height: size }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Path d="M16 4H28V28H4V16C4 9.37 9.37 4 16 4Z" fill={color} />
        <Path d="M36 4H48C54.63 4 60 9.37 60 16V28H36V4Z" fill={accent} />
        <Path d="M36 36H60V48C60 54.63 54.63 60 48 60H36V36Z" fill={color} />
        <Path d="M4 36H28V60H16C9.37 60 4 54.63 4 48V36Z" fill={color} />
      </Svg>
    </View>
  );
}
