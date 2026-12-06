import { Pressable, View, StyleSheet } from "react-native";
import { BrandText } from "@/components/brand/BrandText";
import { BrandIcon } from "@/components/brand/BrandIcon";
import { BrandButton } from "@/components/brand/BrandButton";
import type { Room } from "@/types/room";
import type { DashboardSummary } from "../calculations";
import type { ScheduledBill } from "@/schemas/dashboard";
import { router } from "expo-router";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import { Avatar, Surface } from "@/components/dashboard/DashboardUI";
import { ActivityList } from "@/components/dashboard/ActivityList";
import { MemberContributions } from "@/components/dashboard/MemberContributions";
import { useDashboardStore } from "@/store/dashboardStore";
import { formatCurrency } from "@/lib/currency";
import { BudgetForm, ContributionForm } from "../DashboardForms";
import { monthLabel } from "../calculations";
import type { DashboardSheetName, RoomSection } from "@/types/dashboard";
import { colors } from "@/constants/colors";
import { ExpenseForm } from "@/features/expenses/components/ExpenseForm";

const sheetTitles: Record<DashboardSheetName, string> = {
  rooms: "Your shared spaces",
  record: "Record a contribution",
  members: "Everyone’s contribution",
  plan: "A little planning ahead",
  bills: "Bills on the horizon",
  activity: "The room’s recent story",
  expense: "Add an expense",
};

type DashboardSheetsProps = {
  sheet: DashboardSheetName | null;
  rooms: Room[];
  room: Room;
  summary: DashboardSummary;
  period: string;
  memberId?: string;
  dueBills: ScheduledBill[];
  onClose: () => void;
  onRecord: (memberId?: string) => void;
  onRoomRoute: (section: RoomSection) => void;
  onAddExpense: () => void;
};

export function DashboardSheets({
  sheet,
  rooms,
  room,
  summary,
  period,
  memberId,
  dueBills,
  onClose,
  onRecord,
  onRoomRoute,
  onAddExpense,
}: DashboardSheetsProps) {
  return (
    <DashboardSheet
      visible={sheet !== null}
      title={sheet ? sheetTitles[sheet] : ""}
      onClose={onClose}
    >
      {sheet === "expense" ? (
        <ExpenseForm
          key={room.id}
          room={room}
          showHeading={false}
          onSaved={onClose}
        />
      ) : null}
      {sheet === "rooms" ? (
        <>
          {rooms.map((item, index) => (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityState={{ selected: room.id === item.id }}
              onPress={() => {
                useDashboardStore.getState().selectRoom(item.id);
                onClose();
              }}
            >
              <Surface style={styles.pickerRoom}>
                <Avatar name={item.name} index={index} />
                <View style={{ flex: 1, gap: 5 }}>
                  <BrandText weight="semibold">{item.name}</BrandText>
                  <BrandText style={styles.description}>
                    {item.members.length} members · {item.currency}
                  </BrandText>
                </View>
                {room.id === item.id ? (
                  <BrandIcon name="check" color={colors.orangeInk} />
                ) : null}
              </Surface>
            </Pressable>
          ))}
          <BrandButton
            title="Create another room"
            onPress={() => {
              onClose();
              router.push("/rooms/create");
            }}
          />
        </>
      ) : null}
      {sheet === "record" ? (
        <ContributionForm
          key={`${room.id}-${period}-${memberId}`}
          room={room}
          period={period}
          initialMemberId={memberId}
          onSaved={onClose}
        />
      ) : null}
      {sheet === "plan" ? (
        <BudgetForm
          key={`${room.id}-${period}`}
          room={room}
          period={period}
          initialBudget={summary.forecast}
          onSaved={onClose}
        />
      ) : null}
      {sheet === "members" ? (
        <>
          <BrandText style={styles.description}>
            {monthLabel(period)} · Room contributions only. Person-to-person
            payments and direct purchase settlements are tracked separately.
          </BrandText>
          <MemberContributions
            members={summary.members}
            currency={room.currency}
            onSelect={onRecord}
          />
          <BrandText style={styles.description}>
            A saved monthly budget sets contribution targets equally for its
            selected members. Without a budget, targets follow expense splits.
            Extra contributions stay in the room balance.
          </BrandText>
          <BrandButton
            title="Record a contribution"
            onPress={() => onRecord()}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => onRoomRoute("settlement")}
            style={styles.sampleButton}
          >
            <BrandText style={styles.textLink}>
              View direct purchase settlements →
            </BrandText>
          </Pressable>
        </>
      ) : null}
      {sheet === "activity" ? (
        <ActivityList
          summary={summary}
          members={room.members}
          currency={room.currency}
          limit={30}
        />
      ) : null}
      {sheet === "bills" ? (
        <>
          <BrandText style={styles.description}>
            Planned bills for {monthLabel(period)}. Estimates don’t count as
            spending until an actual expense is entered.
          </BrandText>
          {dueBills.map((bill) => (
            <Surface key={bill.id} style={{ gap: 9 }}>
              <BrandText weight="semibold">{bill.title}</BrandText>
              <BrandText style={styles.description}>
                {formatCurrency(bill.amount, room.currency)} · Due{" "}
                {new Date(bill.dueAt).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                })}
              </BrandText>
            </Surface>
          ))}
          {!dueBills.length ? (
            <BrandText style={styles.description}>
              Nothing planned for this month.
            </BrandText>
          ) : null}
          <BrandButton title="Add an actual bill" onPress={onAddExpense} />
        </>
      ) : null}
    </DashboardSheet>
  );
}

const styles = StyleSheet.create({
  pickerRoom: { flexDirection: "row", alignItems: "center", gap: 12 },
  description: { fontSize: 12, lineHeight: 21, color: colors.muted },
  sampleButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
  },
  textLink: { fontSize: 12, color: colors.orangeInk },
});
