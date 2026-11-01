import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandText } from "@/components/brand/BrandText";
import { SectionHeading } from "@/components/dashboard/DashboardUI";
import { categoryLabels } from "@/features/dashboard/calculations";
import { RoomNotFound } from "@/features/rooms/RoomScreen";
import { useRoom } from "@/features/rooms/useRoom";
import { formatCurrency } from "@/lib/currency";
import { useExpenseStore } from "@/store/expenseStore";
import { router, Stack } from "expo-router";
import { useMemo, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { AddExpenseSheet } from "./components/AddExpenseSheet";
import { BrandButton } from "@/components/brand/BrandButton";

export function ExpensesScreen() {
  const room = useRoom();
  const [expenseOpen, setExpenseOpen] = useState(false);
  const allExpenses = useExpenseStore((state) => state.expenses);
  const expenses = useMemo(
    () =>
      allExpenses
        .filter((expense) => expense.roomId === room?.id)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt)),
    [allExpenses, room?.id],
  );
  if (!room) return <RoomNotFound />;
  return (
    <SafeAreaView style={styles.root}>
      <Stack.Screen options={{ headerShown: false }} />
      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back to room"
          onPress={() =>
            router.navigate({
              pathname: "/rooms/[roomId]",
              params: { roomId: room.id },
            })
          }
          style={styles.back}
        >
          <View style={styles.backIcon}>
            <BrandIcon name="chevron" size={17} />
          </View>
          <BrandText weight="medium" style={styles.backText}>
            Back to room
          </BrandText>
        </Pressable>
        <BrandIcon name="receipt" size={21} color="#49674A" />
      </View>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={
          Platform.OS === "ios"
            ? "padding"
            : Platform.OS === "android"
              ? "height"
              : undefined
        }
      >
        <FlatList
          style={styles.flex}
          data={expenses}
          keyExtractor={(expense) => expense.id}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View>
              <BrandButton
                title="Add expense"
                onPress={() => setExpenseOpen(true)}
              />
              <View style={styles.historyHeading}>
                <SectionHeading title="Room expenses" />
                <BrandText style={styles.count}>
                  {expenses.length} recorded
                </BrandText>
              </View>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.expense}>
              <View style={styles.icon}>
                <BrandIcon name="receipt" size={19} color="#49674A" />
              </View>
              <View style={styles.copy}>
                <BrandText weight="semibold" style={styles.description}>
                  {item.description}
                </BrandText>
                <BrandText style={styles.detail}>
                  Paid by{" "}
                  {room.members.find((member) => member.id === item.paidBy)
                    ?.name ?? "Roommate"}{" "}
                  · {categoryLabels[item.category]}
                </BrandText>
                <BrandText style={styles.detail}>
                  {new Date(item.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  · Split between {item.splitBetween.length}
                </BrandText>
              </View>
              <BrandText weight="semibold" style={styles.total}>
                {formatCurrency(item.amount, room.currency)}
              </BrandText>
            </View>
          )}
          ListEmptyComponent={
            <View style={styles.empty}>
              <BrandIcon name="basket" size={27} color="#49674A" />
              <BrandText weight="semibold" style={styles.description}>
                Your first shared expense starts here
              </BrandText>
              <BrandText style={styles.detail}>
                Tap Add expense to record a purchase for your room.
              </BrandText>
            </View>
          }
        />
      </KeyboardAvoidingView>
      <AddExpenseSheet
        room={room}
        visible={expenseOpen}
        onClose={() => setExpenseOpen(false)}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#F5F6F2" },
  flex: { flex: 1 },
  header: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingVertical: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E7DD",
  },
  back: { minHeight: 44, flexDirection: "row", alignItems: "center", gap: 7 },
  backIcon: { transform: [{ rotate: "180deg" }] },
  backText: { fontSize: 12 },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 30,
  },
  historyHeading: { marginTop: 34, marginBottom: 10 },
  count: { fontSize: 11, color: "#72786D" },
  expense: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 10,
    padding: 14,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7DD",
    borderRadius: 16,
    marginBottom: 10,
  },
  icon: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: "#E8EDE1",
    alignItems: "center",
    justifyContent: "center",
  },
  copy: { flex: 1, minWidth: 100, gap: 5 },
  description: { fontSize: 12, lineHeight: 19 },
  detail: { color: "#72786D", fontSize: 10, lineHeight: 16 },
  total: { fontSize: 13, flexShrink: 1 },
  empty: {
    padding: 22,
    gap: 10,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E7DD",
    borderRadius: 18,
  },
});
