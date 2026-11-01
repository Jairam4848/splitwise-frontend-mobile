import { useEffect, useMemo, useState } from "react";
import { Link, router, useLocalSearchParams } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Animated, { FadeInDown, ReduceMotion } from "react-native-reanimated";
import { BrandButton } from "@/components/brand/BrandButton";
import { BrandIcon, type BrandIconName } from "@/components/brand/BrandIcon";
import { BrandMark } from "@/components/brand/BrandMark";
import { BrandText } from "@/components/brand/BrandText";
import { ActivityList } from "@/components/dashboard/ActivityList";
import { DashboardSheet } from "@/components/dashboard/DashboardSheet";
import {
  Avatar,
  IconButton,
  SectionHeading,
  Surface,
} from "@/components/dashboard/DashboardUI";
import { MemberContributions } from "@/components/dashboard/MemberContributions";
import { OverviewCard } from "@/components/dashboard/OverviewCard";
import { SpendingChart } from "@/components/dashboard/SpendingChart";
import { colors } from "@/constants/colors";
import {
  dashboardSummary,
  monthKey,
  monthLabel,
  shiftMonth,
} from "@/features/dashboard/calculations";
import {
  BudgetForm,
  ContributionForm,
} from "@/features/dashboard/DashboardForms";
import { loadSampleRoom } from "@/features/dashboard/sample";
import { formatCurrency } from "@/lib/currency";
import { useAuthStore } from "@/store/authStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useExpenseStore } from "@/store/expenseStore";
import { useRoomStore } from "@/store/roomStore";

type Sheet =
  "rooms" | "record" | "members" | "plan" | "bills" | "activity" | null;
const enter = (delay: number) =>
  FadeInDown.duration(430).delay(delay).reduceMotion(ReduceMotion.System);

export function DashboardScreen() {
  const { preview } = useLocalSearchParams<{ preview?: string }>();
  const { width } = useWindowDimensions();
  const wide = width >= 850;
  const rooms = useRoomStore((state) => state.rooms);
  const expenses = useExpenseStore((state) => state.expenses);
  const user = useAuthStore((state) => state.user);
  const selectedRoomId = useDashboardStore((state) => state.selectedRoomId);
  const sampleRoomId = useDashboardStore((state) => state.sampleRoomId);
  const contributions = useDashboardStore((state) => state.contributions);
  const plans = useDashboardStore((state) => state.plans);
  const bills = useDashboardStore((state) => state.bills);
  const [period, setPeriod] = useState(() => monthKey());
  const [sheet, setSheet] = useState<Sheet>(null);
  const [memberId, setMemberId] = useState<string>();
  const room = rooms.find((item) => item.id === selectedRoomId) ?? rooms[0];
  const summary = useMemo(
    () =>
      room
        ? dashboardSummary(
            room,
            expenses,
            contributions,
            period,
            plans.find(
              (plan) => plan.roomId === room.id && plan.period === period,
            ),
          )
        : null,
    [room, expenses, contributions, period, plans],
  );
  const dueBills = useMemo(
    () =>
      bills
        .filter(
          (bill) =>
            bill.roomId === room?.id &&
            monthKey(new Date(bill.dueAt)) === period,
        )
        .sort((a, b) => a.dueAt.localeCompare(b.dueAt)),
    [bills, room?.id, period],
  );

  useEffect(() => {
    if (preview === "1" && rooms.length === 0) loadSampleRoom();
  }, [preview, rooms.length]);

  function roomRoute(
    section: "expenses" | "members" | "reports" | "settlement",
  ) {
    setSheet(null);
    if (room)
      router.push({
        pathname: `/rooms/[roomId]/${section}`,
        params: { roomId: room.id },
      });
    else router.push("/rooms/create");
  }

  function recordFor(id?: string) {
    setMemberId(id);
    setSheet("record");
  }

  if (!room || !summary)
    return (
      <SafeAreaView style={styles.root}>
        <View style={styles.empty}>
          <BrandMark size={55} />
          <BrandText weight="displaySemibold" style={styles.emptyTitle}>
            Make room for{`\n`}a calmer month.
          </BrandText>
          <BrandText style={styles.description}>
            One place for the rent, the grocery runs, and everyone’s share.
            Start with your own room or explore a six-person sample.
          </BrandText>
          <BrandButton
            title="Create your first room"
            onPress={() => router.push("/rooms/create")}
          />
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              loadSampleRoom();
              setPeriod(monthKey());
            }}
            style={styles.sampleButton}
          >
            <BrandText weight="semibold" style={styles.textLink}>
              Explore the sample dashboard →
            </BrandText>
          </Pressable>
          <Link href="/auth/signup" style={styles.textLink}>
            Back to sign-up
          </Link>
        </View>
      </SafeAreaView>
    );

  const sheetTitles: Record<Exclude<Sheet, null>, string> = {
    rooms: "Your shared spaces",
    record: "Record a contribution",
    members: "Everyone’s contribution",
    plan: "A little planning ahead",
    bills: "Bills on the horizon",
    activity: "The room’s recent story",
  };
  const quickActions: {
    icon: BrandIconName;
    label: string;
    color: string;
    background: string;
    action: () => void;
  }[] = [
    {
      icon: "plus",
      label: "Add expense",
      color: colors.orangeInk,
      background: colors.orangeLight,
      action: () => roomRoute("expenses"),
    },
    {
      icon: "wallet",
      label: "Contribution",
      color: colors.sageInk,
      background: colors.sage,
      action: () => recordFor(),
    },
    {
      icon: "users",
      label: "Roommates",
      color: colors.lilacInk,
      background: colors.lilac,
      action: () => roomRoute("members"),
    },
  ];
  const nav: {
    label: string;
    icon: BrandIconName;
    action: () => void;
    active?: boolean;
  }[] = [
    {
      label: "Home",
      icon: "home",
      active: true,
      action: () => {
        setPeriod(monthKey());
      },
    },
    { label: "Rooms", icon: "users", action: () => router.push("/rooms") },
    { label: "Expenses", icon: "receipt", action: () => roomRoute("expenses") },
    { label: "Settle", icon: "wallet", action: () => setSheet("members") },
    { label: "You", icon: "user", action: () => router.push("/profile") },
  ];

  return (
    <SafeAreaView style={styles.root} edges={["top", "left", "right"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Animated.View entering={enter(0)} style={styles.header}>
          <View style={styles.headerBrand}>
            <BrandMark size={30} />
            <View>
              <BrandText weight="medium" style={styles.eyebrow}>
                YOUR SHARED SPACE
              </BrandText>
              <BrandText weight="displaySemibold" style={styles.greeting}>
                {user ? `Hey, ${user.name.split(" ")[0]}.` : "Hey, roomie."}
              </BrandText>
            </View>
          </View>
          <View style={styles.headerActions}>
            <IconButton
              icon="bell"
              label="View upcoming bills"
              onPress={() => setSheet("bills")}
            >
              {dueBills.length > 0 ? (
                <View style={styles.notificationDot} />
              ) : null}
            </IconButton>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Your profile"
              onPress={() => router.push("/profile")}
              style={styles.profileButton}
            >
              <Avatar name={user?.name ?? "Roomie"} size={40} />
            </Pressable>
          </View>
        </Animated.View>

        <Animated.View entering={enter(50)} style={styles.roomControls}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Switch room. Current room: ${room.name}`}
            onPress={() => setSheet("rooms")}
            style={styles.roomSelector}
          >
            <View style={styles.roomIcon}>
              <BrandIcon name="home" size={18} color={colors.orangeInk} />
            </View>
            <View style={{ flex: 1, gap: 4 }}>
              <BrandText
                weight="semibold"
                style={styles.roomName}
                numberOfLines={1}
              >
                {room.name}
              </BrandText>
              <BrandText style={styles.roomDetail}>
                {room.members.length} roommates · {room.currency}
              </BrandText>
            </View>
            <View style={{ transform: [{ rotate: "90deg" }] }}>
              <BrandIcon name="chevron" size={15} color={colors.muted} />
            </View>
          </Pressable>
          <View style={styles.periodRow}>
            <View>
              <BrandText weight="displaySemibold" style={styles.periodTitle}>
                {monthLabel(period)}
              </BrandText>
              <BrandText style={styles.periodSubtitle}>
                A little less math. A lot more home.
              </BrandText>
            </View>
            <View style={styles.periodActions}>
              {period !== monthKey() ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setPeriod(monthKey())}
                  style={styles.today}
                >
                  <BrandText style={styles.todayText}>Today</BrandText>
                </Pressable>
              ) : null}
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Previous month"
                onPress={() => setPeriod(shiftMonth(period, -1))}
                style={styles.monthArrow}
              >
                <View style={{ transform: [{ rotate: "180deg" }] }}>
                  <BrandIcon name="chevron" size={15} />
                </View>
              </Pressable>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Next month"
                onPress={() => setPeriod(shiftMonth(period, 1))}
                style={styles.monthArrow}
              >
                <BrandIcon name="chevron" size={15} />
              </Pressable>
            </View>
          </View>
          {room.id === sampleRoomId ? (
            <View style={styles.sampleRow}>
              <View style={styles.sampleBadge}>
                <BrandText weight="semibold" style={styles.sampleText}>
                  SAMPLE ROOM
                </BrandText>
              </View>
              <BrandText style={styles.sampleHint}>
                A six-person home, just to explore.
              </BrandText>
            </View>
          ) : null}
        </Animated.View>

        <View style={[styles.columns, wide && styles.wideColumns]}>
          <View style={[styles.column, wide && styles.wideColumn]}>
            <Animated.View entering={enter(100)}>
              <OverviewCard
                summary={summary}
                currency={room.currency}
                onMembers={() => setSheet("members")}
                onPlan={() => setSheet("plan")}
              />
            </Animated.View>
            <Animated.View entering={enter(150)} style={styles.quickActions}>
              {quickActions.map((action) => (
                <Pressable
                  key={action.label}
                  accessibilityRole="button"
                  onPress={action.action}
                  style={styles.quickAction}
                >
                  <View
                    style={[
                      styles.quickIcon,
                      { backgroundColor: action.background },
                    ]}
                  >
                    <BrandIcon
                      name={action.icon}
                      color={action.color}
                      size={22}
                    />
                  </View>
                  <BrandText weight="medium" style={styles.quickLabel}>
                    {action.label}
                  </BrandText>
                </Pressable>
              ))}
            </Animated.View>
            <Animated.View entering={enter(200)}>
              <SectionHeading
                title="Everyone’s share"
                action={`All ${room.members.length}`}
                onPress={() => setSheet("members")}
              />
              <View style={styles.contributionProgress}>
                <BrandText style={styles.progressLabel}>
                  {summary.paidCount} of {room.members.length} have covered
                  their contribution
                </BrandText>
                <View style={styles.progressTrack}>
                  <View
                    style={[
                      styles.progressFill,
                      {
                        width: `${(summary.paidCount / room.members.length) * 100}%`,
                      },
                    ]}
                  />
                </View>
              </View>
              <MemberContributions
                members={summary.members}
                currency={room.currency}
                limit={3}
                onSelect={recordFor}
              />
            </Animated.View>
            <View>
              <SectionHeading
                title="Recent activity"
                action="See all"
                onPress={() => setSheet("activity")}
              />
              <ActivityList
                summary={summary}
                members={room.members}
                currency={room.currency}
              />
            </View>
          </View>

          <View style={[styles.column, wide && styles.wideColumn]}>
            <Animated.View entering={enter(230)}>
              <SectionHeading
                title="Where it all goes"
                action="Reports"
                onPress={() => roomRoute("reports")}
              />
              <SpendingChart summary={summary} currency={room.currency} />
            </Animated.View>
            <View>
              <SectionHeading
                title="On the horizon"
                action="All bills"
                onPress={() => setSheet("bills")}
              />
              <Surface style={{ gap: 16 }}>
                {dueBills.length ? (
                  dueBills.slice(0, 2).map((bill) => (
                    <View key={bill.id} style={styles.billRow}>
                      <View style={styles.billIcon}>
                        <BrandIcon
                          name="calendar"
                          size={18}
                          color={colors.lilacInk}
                        />
                      </View>
                      <View style={{ flex: 1, gap: 5 }}>
                        <BrandText weight="semibold" style={styles.billTitle}>
                          {bill.title}
                        </BrandText>
                        <BrandText style={styles.billDue}>
                          Due{" "}
                          {new Date(bill.dueAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })}
                        </BrandText>
                      </View>
                      <BrandText weight="semibold" style={styles.billAmount}>
                        {formatCurrency(bill.amount, room.currency)}
                      </BrandText>
                    </View>
                  ))
                ) : (
                  <BrandText style={styles.description}>
                    No planned bills for this month. Actual bills appear in
                    Expenses when you record them.
                  </BrandText>
                )}
                <BrandText style={styles.estimateNote}>
                  Planned amounts are estimates, excluded from actual spending.
                </BrandText>
              </Surface>
            </View>
            <Surface style={styles.togetherCard}>
              <View style={styles.togetherIcon}>
                <BrandIcon name="spark" size={24} color={colors.sageInk} />
              </View>
              <BrandText weight="display" style={styles.togetherTitle}>
                Good things,{`\n`}better shared.
              </BrandText>
              <BrandText style={styles.togetherCopy}>
                The rent. The grocery runs. The peace of knowing where you
                stand.
              </BrandText>
            </Surface>
          </View>
        </View>
        <BrandText style={styles.localNote}>
          Local preview · your changes reset when the app restarts.
        </BrandText>
      </ScrollView>

      <SafeAreaView edges={["bottom"]} style={styles.dockOuter}>
        <View style={styles.dock}>
          {nav.map((item) => (
            <Pressable
              key={item.label}
              accessibilityRole="button"
              accessibilityState={{ selected: !!item.active }}
              onPress={item.action}
              style={styles.navItem}
            >
              <View style={[styles.navIcon, item.active && styles.activeNav]}>
                <BrandIcon
                  name={item.icon}
                  size={21}
                  color={item.active ? colors.orangeInk : colors.muted}
                />
              </View>
              <BrandText
                weight={item.active ? "semibold" : "regular"}
                style={[
                  styles.navLabel,
                  item.active && { color: colors.orangeInk },
                ]}
              >
                {item.label}
              </BrandText>
            </Pressable>
          ))}
        </View>
      </SafeAreaView>

      <DashboardSheet
        visible={sheet !== null}
        title={sheet ? sheetTitles[sheet] : ""}
        onClose={() => setSheet(null)}
      >
        {sheet === "rooms" ? (
          <>
            {rooms.map((item, index) => (
              <Pressable
                key={item.id}
                accessibilityRole="button"
                accessibilityState={{ selected: room.id === item.id }}
                onPress={() => {
                  useDashboardStore.getState().selectRoom(item.id);
                  setSheet(null);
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
                setSheet(null);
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
            onSaved={() => setSheet(null)}
          />
        ) : null}
        {sheet === "plan" ? (
          <BudgetForm
            key={`${room.id}-${period}`}
            room={room}
            period={period}
            initialBudget={summary.forecast}
            onSaved={() => setSheet(null)}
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
              onSelect={recordFor}
            />
            <BrandText style={styles.description}>
              Shares are allocated from each expense’s selected members,
              including rounding remainders. Extra contributions are shown as
              credit; they aren’t silently transferred.
            </BrandText>
            <BrandButton
              title="Record a contribution"
              onPress={() => recordFor()}
            />
            <Pressable
              accessibilityRole="button"
              onPress={() => roomRoute("settlement")}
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
            <BrandButton
              title="Add an actual bill"
              onPress={() => roomRoute("expenses")}
            />
          </>
        ) : null}
      </DashboardSheet>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },
  content: {
    width: "100%",
    maxWidth: 1080,
    alignSelf: "center",
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
    gap: 23,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  headerBrand: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    gap: 10,
    alignItems: "center",
  },
  eyebrow: {
    fontSize: 8,
    letterSpacing: 1.8,
    color: colors.muted,
    marginBottom: 5,
  },
  greeting: { fontSize: 25, letterSpacing: -0.7 },
  headerActions: { flexDirection: "row", gap: 9, alignItems: "center" },
  profileButton: {
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  notificationDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: colors.orange,
    position: "absolute",
    top: 9,
    right: 10,
  },
  roomControls: { gap: 18 },
  roomSelector: {
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    padding: 13,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.line,
    borderRadius: 17,
  },
  roomIcon: {
    width: 35,
    height: 35,
    backgroundColor: colors.orangeLight,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  roomName: { fontSize: 13 },
  roomDetail: { fontSize: 10, color: colors.muted },
  periodRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
  },
  periodTitle: { fontSize: 23, letterSpacing: -0.6 },
  periodSubtitle: { fontSize: 10, color: colors.muted, marginTop: 5 },
  periodActions: { flexDirection: "row", alignItems: "center", gap: 2 },
  monthArrow: {
    width: 33,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  today: { minHeight: 44, justifyContent: "center", paddingHorizontal: 3 },
  todayText: { fontSize: 9, color: colors.orangeInk },
  sampleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
    flexWrap: "wrap",
    marginTop: -3,
  },
  sampleBadge: {
    backgroundColor: colors.orangeLight,
    paddingHorizontal: 6,
    paddingVertical: 4,
    borderRadius: 5,
  },
  sampleText: { fontSize: 7, letterSpacing: 0.8, color: colors.orangeInk },
  sampleHint: { fontSize: 9, color: colors.muted },
  columns: { gap: 20 },
  wideColumns: { flexDirection: "row", alignItems: "flex-start", gap: 24 },
  column: { gap: 21, minWidth: 0 },
  wideColumn: { flex: 1 },
  quickActions: { flexDirection: "row", gap: 10, paddingVertical: 2 },
  quickAction: {
    flex: 1,
    alignItems: "center",
    gap: 9,
    paddingVertical: 3,
    minHeight: 70,
  },
  quickIcon: {
    width: 47,
    height: 47,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  quickLabel: { fontSize: 10 },
  contributionProgress: { gap: 9, marginBottom: 13 },
  progressLabel: { fontSize: 10, color: colors.muted },
  progressTrack: {
    height: 4,
    borderRadius: 2,
    backgroundColor: "#E6E2D8",
    overflow: "hidden",
  },
  progressFill: { height: "100%", backgroundColor: "#8DA17D", borderRadius: 2 },
  billRow: { flexDirection: "row", alignItems: "center", gap: 9 },
  billIcon: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: colors.lilac,
    alignItems: "center",
    justifyContent: "center",
  },
  billTitle: { fontSize: 11 },
  billDue: { fontSize: 9, color: colors.muted },
  billAmount: { fontSize: 12 },
  estimateNote: { fontSize: 8, color: colors.muted, lineHeight: 14 },
  togetherCard: {
    backgroundColor: "#EAF0E4",
    borderColor: "#DDE5D4",
    gap: 11,
    alignItems: "center",
    padding: 25,
  },
  togetherIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#DCE6D1",
    alignItems: "center",
    justifyContent: "center",
  },
  togetherTitle: {
    fontSize: 26,
    textAlign: "center",
    letterSpacing: -0.7,
    lineHeight: 30,
  },
  togetherCopy: {
    fontSize: 11,
    lineHeight: 19,
    textAlign: "center",
    color: colors.sageInk,
    maxWidth: 230,
  },
  localNote: {
    fontSize: 9,
    color: colors.muted,
    textAlign: "center",
    marginTop: 4,
  },
  dockOuter: {
    borderTopWidth: 1,
    borderTopColor: colors.line,
    backgroundColor: colors.card,
  },
  dock: {
    flexDirection: "row",
    width: "100%",
    maxWidth: 650,
    alignSelf: "center",
    paddingTop: 7,
    paddingBottom: 5,
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    minHeight: 57,
  },
  navIcon: {
    width: 39,
    height: 29,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  activeNav: { backgroundColor: colors.orangeLight },
  navLabel: { fontSize: 9, color: colors.muted },
  pickerRoom: { flexDirection: "row", alignItems: "center", gap: 12 },
  empty: {
    flex: 1,
    width: "100%",
    maxWidth: 460,
    alignSelf: "center",
    justifyContent: "center",
    gap: 24,
    padding: 28,
  },
  emptyTitle: { fontSize: 38, letterSpacing: -1.2, lineHeight: 44 },
  description: { fontSize: 12, lineHeight: 21, color: colors.muted },
  sampleButton: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 6,
  },
  textLink: { fontSize: 12, color: colors.orangeInk },
});
