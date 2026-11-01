import { View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";
import { colors } from "@/constants/colors";

export type BrandIconName =
  | "arrow"
  | "user"
  | "mail"
  | "lock"
  | "eye"
  | "eye-off"
  | "home"
  | "basket"
  | "bolt"
  | "check"
  | "spark"
  | "close"
  | "plus"
  | "chevron"
  | "users"
  | "wallet"
  | "calendar"
  | "chart"
  | "bell"
  | "receipt";

const paths: Record<BrandIconName, string> = {
  arrow: "M5 12H19M13 6L19 12L13 18",
  user: "M5 21V19A7 7 0 0 1 19 19V21M16 7A4 4 0 1 1 8 7A4 4 0 0 1 16 7Z",
  mail: "M3 6L12 13L21 6",
  lock: "M7 10V7A5 5 0 0 1 17 7V10M12 14V17",
  eye: "M2 12S5.5 5 12 5S22 12 22 12S18.5 19 12 19S2 12 2 12Z",
  "eye-off":
    "M3 3L21 21M9.8 5.2A12 12 0 0 1 12 5C18.5 5 22 12 22 12A20 20 0 0 1 18.6 16M6.3 6.3A21 21 0 0 0 2 12S5.5 19 12 19A12 12 0 0 0 16 18.3",
  home: "M3 10L12 3L21 10V20H15V14H9V20H3V10Z",
  basket: "M3 10H21L18 21H6L3 10ZM7 10L10 3M17 10L14 3M9 14V17M15 14V17",
  bolt: "M13 2L4 14H11L10 22L20 9H13V2Z",
  check: "M5 12L10 17L19 7",
  spark: "M12 3L14.4 9.6L21 12L14.4 14.4L12 21L9.6 14.4L3 12L9.6 9.6L12 3Z",
  close: "M6 6L18 18M18 6L6 18",
  plus: "M12 5V19M5 12H19",
  chevron: "M9 5L16 12L9 19",
  users:
    "M3 21V19A5 5 0 0 1 13 19V21M12 4A4 4 0 1 1 4 4A4 4 0 0 1 12 4ZM16 3A4 4 0 0 1 16 11M17 15A5 5 0 0 1 21 20V21",
  wallet:
    "M3 7V5A2 2 0 0 1 5 3H18V7M3 7H20V21H5A2 2 0 0 1 3 19V7ZM20 11H15V17H20M16 14H17",
  calendar: "M4 5H20V21H4V5ZM8 3V7M16 3V7M4 10H20M8 14H9M13 14H14M8 17H9",
  chart: "M4 20H21M7 16V11M12 16V6M17 16V3",
  bell: "M5 17H19L17 14V9A5 5 0 0 0 7 9V14L5 17ZM10 21H14",
  receipt:
    "M5 3L8 5L12 3L16 5L19 3V21L16 19L12 21L8 19L5 21V3ZM8 9H16M8 13H16M8 16H12",
};

export function BrandIcon({
  name,
  size = 20,
  color = colors.ink,
  strokeWidth = 1.6,
}: {
  name: BrandIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}) {
  return (
    <View
      style={{ width: size, height: size }}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <Path d={paths[name]} />
        {name === "mail" ? (
          <Rect x={3} y={5} width={18} height={14} rx={3} />
        ) : null}
        {name === "lock" ? (
          <Rect x={4} y={10} width={16} height={11} rx={3} />
        ) : null}
        {name === "eye" ? <Circle cx={12} cy={12} r={3} /> : null}
      </Svg>
    </View>
  );
}
