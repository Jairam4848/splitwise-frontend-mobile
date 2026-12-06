import { useAuthStore } from "@/store/authStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useExpenseStore } from "@/store/expenseStore";
import { useRoomStore } from "@/store/roomStore";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import { dashboardSummary, monthKey } from "./calculations";
import { loadSampleRoom } from "./sample";

export function useDashboardData() {
  const { preview } = useLocalSearchParams<{ preview?: string }>();
  const rooms = useRoomStore((state) => state.rooms);
  const expenses = useExpenseStore((state) => state.expenses);
  const reimbursements = useExpenseStore((state) => state.reimbursements);
  const user = useAuthStore((state) => state.user);
  const selectedRoomId = useDashboardStore((state) => state.selectedRoomId);
  const sampleRoomId = useDashboardStore((state) => state.sampleRoomId);
  const contributions = useDashboardStore((state) => state.contributions);
  const plans = useDashboardStore((state) => state.plans);
  const monthlyBudgets = useDashboardStore((state) => state.monthlyBudgets);
  const bills = useDashboardStore((state) => state.bills);
  const [period, setPeriod] = useState(() => monthKey());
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
            monthlyBudgets,
            reimbursements,
          )
        : null,
    [
      room,
      expenses,
      contributions,
      period,
      plans,
      monthlyBudgets,
      reimbursements,
    ],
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

  return {
    rooms,
    room,
    user,
    sampleRoomId,
    summary,
    dueBills,
    period,
    setPeriod,
  };
}
