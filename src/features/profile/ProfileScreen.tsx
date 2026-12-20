import { useState } from "react";
import { router } from "expo-router";
import { Pressable, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { useAuthStore } from "@/store/authStore";
import { useRoomStore } from "@/store/roomStore";
import { useExpenseStore } from "@/store/expenseStore";
import { ProfileIdentityCard } from "./components/ProfileIdentityCard";
import { ProfileActivity } from "./components/ProfileActivity";
import { ProfileMenuItem } from "./components/ProfileMenuItem";
import { SignOutSheet } from "./components/SignOutSheet";

export function ProfileScreen() {
  const user = useAuthStore((state) => state.user);
  const rooms = useRoomStore((state) => state.rooms);
  const expenses = useExpenseStore((state) => state.expenses);
  const payments = useExpenseStore((state) => state.payments);
  const [sheet, setSheet] = useState<"account" | "about" | "signOut" | null>(
    null,
  );
  const visibleRooms = user
    ? rooms.filter((room) =>
        room.members.some((member) => member.id === user.id),
      )
    : rooms;
  const roomIds = new Set(visibleRooms.map((room) => room.id));
  return (
    <SafeAreaView style={styles.root} edges={["left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.heading}>
          <BrandText weight="semibold" style={styles.eyebrow}>
            A LITTLE SPACE FOR YOU
          </BrandText>
          <BrandText
            accessibilityRole="header"
            weight="displaySemibold"
            style={styles.title}
          >
            Your profile
          </BrandText>
        </View>
        <ProfileIdentityCard user={user} />
        {!user ? (
          <View style={styles.welcome}>
            <View style={styles.welcomeHeading}>
              <BrandIcon name="spark" size={17} color="#A87846" />
              <BrandText weight="semibold" style={styles.welcomeTitle}>
                Make yourself at home
              </BrandText>
            </View>
            <BrandText style={styles.description}>
              You’re exploring a local preview. Account sign-in is not connected
              yet.
            </BrandText>
            <View style={styles.authActions}>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.navigate("/auth/login")}
                style={styles.login}
              >
                <BrandText weight="semibold" style={styles.loginText}>
                  Log in
                </BrandText>
                <BrandIcon name="arrow" size={16} color="#FFFFFF" />
              </Pressable>
              <Pressable
                accessibilityRole="button"
                onPress={() => router.navigate("/auth/signup")}
                style={styles.signup}
              >
                <BrandText weight="semibold" style={styles.signupText}>
                  Create account
                </BrandText>
              </Pressable>
            </View>
          </View>
        ) : null}
        <ProfileActivity
          rooms={visibleRooms.length}
          expenses={
            expenses.filter((expense) => roomIds.has(expense.roomId)).length
          }
          payments={
            payments.filter((payment) => roomIds.has(payment.roomId)).length
          }
          preview={!user}
        />
        <View style={styles.section}>
          <BrandText weight="semibold" style={styles.sectionTitle}>
            Your shared life
          </BrandText>
          <View style={styles.menu}>
            <ProfileMenuItem
              icon="home"
              title="Your rooms"
              description="The spaces you share"
              onPress={() => router.navigate("/rooms")}
            />
            <ProfileMenuItem
              icon="chart"
              title="Room dashboard"
              description="Monthly spending and contributions"
              onPress={() => router.navigate("/dashboard")}
              last
            />
          </View>
        </View>
        <View style={styles.section}>
          <BrandText weight="semibold" style={styles.sectionTitle}>
            Account & app
          </BrandText>
          <View style={styles.menu}>
            {user ? (
              <ProfileMenuItem
                icon="user"
                title="Account details"
                description="Your name and email address"
                onPress={() => setSheet("account")}
              />
            ) : null}
            <ProfileMenuItem
              icon="lock"
              title="About your data"
              description="How this local preview works"
              onPress={() => setSheet("about")}
              last
            />
          </View>
        </View>
        {user ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => setSheet("signOut")}
            style={styles.signOut}
          >
            <BrandIcon name="arrow" size={17} color="#B94C39" />
            <BrandText weight="semibold" style={styles.signOutText}>
              Sign out
            </BrandText>
          </Pressable>
        ) : null}
        <BrandText style={styles.footer}>
          Split Wise · A little less figuring it all out.
        </BrandText>
      </ScrollView>
      {sheet === "signOut" ? (
        <SignOutSheet onClose={() => setSheet(null)} />
      ) : null}
      {sheet === "account" && user ? (
        <DashboardSheet
          visible
          title="Account details"
          onClose={() => setSheet(null)}
        >
          <BrandText style={styles.eyebrow}>NAME</BrandText>
          <BrandText weight="semibold">{user.name}</BrandText>
          <BrandText style={styles.eyebrow}>EMAIL ADDRESS</BrandText>
          <BrandText>{user.email}</BrandText>
        </DashboardSheet>
      ) : null}
      {sheet === "about" ? (
        <DashboardSheet
          visible
          title="About your data"
          onClose={() => setSheet(null)}
        >
          <BrandText style={styles.description}>
            Accounts and API-created rooms are saved on the backend. Sign in
            again after reloading to restore your rooms. Expenses, budgets and
            repayments are currently local preview data.
          </BrandText>
          <BrandText style={styles.description}>
            Authentication is connected to the API. Member additions and room
            edits are not synchronized yet. Adding a roommate creates a local
            member; it does not send an invitation or create an account.
          </BrandText>
          <BrandText style={styles.description}>
            Recording a payment updates your balances. It does not send money.
          </BrandText>
        </DashboardSheet>
      ) : null}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F9F6FA" },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 12,
  },
  heading: { gap: 4 },
  eyebrow: { fontSize: 8, letterSpacing: 1.3, color: "#9B7EAD" },
  title: { fontSize: 29, letterSpacing: -0.7 },
  welcome: {
    padding: 12,
    gap: 8,
    backgroundColor: "#F6EFE4",
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#EEE1CE",
  },
  welcomeHeading: { flexDirection: "row", gap: 7, alignItems: "center" },
  welcomeTitle: { fontSize: 13 },
  description: { fontSize: 12, lineHeight: 20, color: "#887D8F" },
  authActions: { flexDirection: "row", flexWrap: "wrap", gap: 9 },
  login: {
    flex: 1,
    minWidth: 95,
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: "#76648D",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  loginText: { fontSize: 12, color: "#FFFFFF" },
  signup: {
    flex: 1,
    minWidth: 120,
    minHeight: 44,
    borderRadius: 12,
    backgroundColor: "#FFFDFA",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E7DBCD",
  },
  signupText: { fontSize: 12, color: "#76648D" },
  section: { gap: 7 },
  sectionTitle: { fontSize: 14 },
  menu: {
    backgroundColor: "#FFFDFA",
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E9E0ED",
  },
  signOut: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    borderRadius: 14,
    backgroundColor: "#F8EAE5",
  },
  signOutText: { fontSize: 12, color: "#B94C39" },
  footer: {
    fontSize: 10,
    lineHeight: 17,
    textAlign: "center",
    color: "#AC9BB5",
    paddingTop: 3,
  },
});
