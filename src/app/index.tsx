import { Link } from "expo-router";
import { Text } from "react-native";
import { Screen } from "@/components/Screen";
import { APP_NAME } from "@/constants/config";

export default function Index() {
  return (
    <Screen title={APP_NAME}>
      <Text>Share expenses, track balances, and settle up with your room.</Text>
      <Link href="/rooms">Explore rooms locally</Link>
      <Link href="/auth/login">Log in</Link>
      <Link href="/auth/signup">Sign up</Link>
    </Screen>
  );
}
