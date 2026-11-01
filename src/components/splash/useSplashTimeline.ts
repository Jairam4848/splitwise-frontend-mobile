import { useEffect, useState } from "react";
import {
  cancelAnimation,
  Easing,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from "react-native-reanimated";

export type SplashPhase =
  "initial" | "animating" | "completed" | "transitioning";

export const SPLASH_ANIMATION_MS = 4250;
export const SPLASH_TRANSITION_MS = 250;

export function useSplashTimeline(onComplete: () => void) {
  const reducedMotion = useReducedMotion();
  const progress = useSharedValue(reducedMotion ? 1 : 0);
  const opacity = useSharedValue(1);
  const [phase, setPhase] = useState<SplashPhase>("initial");

  useEffect(() => {
    const duration = reducedMotion ? 450 : SPLASH_ANIMATION_MS;
    progress.set(
      reducedMotion ? 1 : withTiming(1, { duration, easing: Easing.linear }),
    );
    // Keep the static composition visible when reduced motion skips delayed animations.
    opacity.set(
      reducedMotion
        ? 1
        : withDelay(duration + 50, withTiming(0, { duration: 190 })),
    );
    const initial = setTimeout(() => setPhase("animating"), 0);
    const completed = setTimeout(() => setPhase("completed"), duration);
    const transitioning = setTimeout(
      () => setPhase("transitioning"),
      duration + 50,
    );
    const navigation = setTimeout(onComplete, duration + SPLASH_TRANSITION_MS);

    return () => {
      clearTimeout(initial);
      clearTimeout(completed);
      clearTimeout(transitioning);
      clearTimeout(navigation);
      cancelAnimation(progress);
      cancelAnimation(opacity);
    };
  }, [onComplete, opacity, progress, reducedMotion]);

  return { progress, opacity, phase, reducedMotion };
}
