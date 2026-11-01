import { FadeInDown, ReduceMotion } from "react-native-reanimated";

export const dashboardEnter = (delay: number) =>
  FadeInDown.duration(430).delay(delay).reduceMotion(ReduceMotion.System);
