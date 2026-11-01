import "../../global.css";
import { useCallback, useState, useSyncExternalStore } from "react";
import { View } from "react-native";
import { Stack } from "expo-router";
import { useFonts } from "expo-font";
import * as NativeSplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { Outfit_500Medium } from "@expo-google-fonts/outfit/500Medium";
import { Outfit_600SemiBold } from "@expo-google-fonts/outfit/600SemiBold";
import { Outfit_700Bold } from "@expo-google-fonts/outfit/700Bold";
import { DMSans_400Regular } from "@expo-google-fonts/dm-sans/400Regular";
import { DMSans_500Medium } from "@expo-google-fonts/dm-sans/500Medium";
import { DMSans_600SemiBold } from "@expo-google-fonts/dm-sans/600SemiBold";
import { BrandFontsContext } from "@/components/brand/BrandText";
import { colors } from "@/constants/colors";
import { SplashScreen } from "@/features/splash/SplashScreen";

void NativeSplashScreen.preventAutoHideAsync().catch(() => undefined);

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function RootLayout() {
  // Match the server's first render before measuring the animated splash on web.
  const clientReady = useSyncExternalStore(
    subscribeToHydration,
    clientSnapshot,
    serverSnapshot,
  );
  const [splashComplete, setSplashComplete] = useState(false);
  const [loaded, error] = useFonts({
    Outfit_500Medium,
    Outfit_600SemiBold,
    Outfit_700Bold,
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
  });
  const completeSplash = useCallback(() => setSplashComplete(true), []);
  const onLayout = useCallback(() => {
    if (loaded || error)
      void NativeSplashScreen.hideAsync().catch(() => undefined);
  }, [loaded, error]);

  if (!clientReady || (!loaded && !error)) return null;

  return (
    <BrandFontsContext.Provider value={loaded}>
      <View
        style={{ flex: 1, backgroundColor: colors.paper }}
        onLayout={onLayout}
      >
        <StatusBar style="dark" />
        {!splashComplete ? (
          <SplashScreen onComplete={completeSplash} />
        ) : (
          <Stack
            screenOptions={{
              headerTitle: "RoomSplit Wise",
              headerTintColor: colors.orange,
              contentStyle: { backgroundColor: colors.paper },
            }}
          >
            <Stack.Screen
              name="dashboard"
              options={{ headerShown: false, animation: "fade" }}
            />
            <Stack.Screen
              name="index"
              options={{ headerShown: false, animation: "none" }}
            />
            <Stack.Screen
              name="auth/signup"
              options={{
                headerShown: false,
                animation: "fade",
                animationDuration: 200,
              }}
            />
            <Stack.Screen
              name="auth/login"
              options={{
                headerShown: false,
                animation: "fade",
                animationDuration: 200,
              }}
            />
          </Stack>
        )}
      </View>
    </BrandFontsContext.Provider>
  );
}
