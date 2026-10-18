import "../../global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerTitle: "Splitwise",
        headerTintColor: "#087f70",
        contentStyle: { backgroundColor: "#f3f8f6" },
      }}
    />
  );
}
