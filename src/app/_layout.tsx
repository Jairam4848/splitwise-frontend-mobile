import { BrandFontsContext } from "@/components/brand/BrandText";
import { Toast } from "@/components/Toast";
import { AppHeader } from "@/components/layout/AppHeader";
import { AppNavigation } from "@/components/layout/AppNavigation";
import { colors } from "@/constants/colors";
import { SplashScreen } from "@/features/splash/SplashScreen";
import { DMSans_400Regular } from "@expo-google-fonts/dm-sans/400Regular";
import { DMSans_500Medium } from "@expo-google-fonts/dm-sans/500Medium";
import { DMSans_600SemiBold } from "@expo-google-fonts/dm-sans/600SemiBold";
import { Outfit_500Medium } from "@expo-google-fonts/outfit/500Medium";
import { Outfit_600SemiBold } from "@expo-google-fonts/outfit/600SemiBold";
import { Outfit_700Bold } from "@expo-google-fonts/outfit/700Bold";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as NativeSplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useCallback, useState, useSyncExternalStore } from "react";
import { View } from "react-native";
import "../../global.css";

void NativeSplashScreen.preventAutoHideAsync().catch(() => undefined);

const subscribeToHydration = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

export default function RootLayout() {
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
              header: ({ route }) => (
                <AppHeader
                  roomId={
                    (route.params as { roomId?: string } | undefined)?.roomId
                  }
                />
              ),
              contentStyle: { backgroundColor: colors.paper },
            }}
          >
            <Stack.Screen name="dashboard" options={{ animation: "fade" }} />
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
              name="auth/forgot-password"
              options={{ headerShown: false }}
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
        {splashComplete ? <AppNavigation /> : null}
        <Toast />
      </View>
    </BrandFontsContext.Provider>
  );
}
