import { Link } from "expo-router";
import { Text } from "react-native";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { EmptyState } from "@/components/EmptyState";
import { Screen } from "@/components/Screen";
import { useAuthStore } from "@/store/authStore";
import { useExpenseStore } from "@/store/expenseStore";
import { useRoomStore } from "@/store/roomStore";
import { useDashboardStore } from "@/store/dashboardStore";

export function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const clearSession = useAuthStore((state) => state.clearSession);
  return (
    <Screen title="Your profile">
      {user ? (
        <>
          <Card>
            <Text>{user.name}</Text>
            <Text>{user.email}</Text>
          </Card>
          <Button
            title="Sign out"
            onPress={() => {
              useExpenseStore.getState().reset();
              useDashboardStore.getState().reset();
              useRoomStore.getState().reset();
              clearSession();
            }}
          />
        </>
      ) : (
        <>
          <EmptyState
            title="Local preview"
            description="Connect an authentication service to enable accounts."
          />
          <Link href="/auth/login">Log in</Link>
          <Link href="/auth/signup">Sign up</Link>
        </>
      )}
      <Link href="/rooms">Your rooms</Link>
      <Link href="/dashboard">Room dashboard</Link>
    </Screen>
  );
}
