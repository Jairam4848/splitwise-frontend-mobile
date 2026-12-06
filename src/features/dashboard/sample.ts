import { useRoomStore } from "@/store/roomStore";
import { useExpenseStore } from "@/store/expenseStore";
import { useDashboardStore } from "@/store/dashboardStore";
import { useAuthStore } from "@/store/authStore";
import { monthKey } from "@/features/dashboard/calculations";
import type { Category } from "@/constants/categories";

/** Only called by an explicit preview/sample action. Never replaces existing rooms. */
export function loadSampleRoom(now = new Date()): string {
  const previousId = useDashboardStore.getState().sampleRoomId;
  if (
    previousId &&
    useRoomStore.getState().rooms.some((room) => room.id === previousId)
  ) {
    useDashboardStore.getState().selectRoom(previousId);
    return previousId;
  }
  const names = ["Rahul", "Arjun", "Kiran", "Naveen", "Sai", "Rohit"];
  const people = names.map((name) => ({
    id: `sample-${name.toLowerCase()}`,
    name,
  }));
  const user = useAuthStore.getState().user;
  if (user) people[0] = { id: user.id, name: user.name };
  const room = useRoomStore
    .getState()
    .createRoom({ name: "Hyderabad Flat", currency: "INR" }, people[0]);
  people
    .slice(1)
    .forEach((member) => useRoomStore.getState().addMember(room.id, member));
  const definitions: {
    description: string;
    amount: number;
    category: Category;
    day: number;
  }[] = [
    { description: "Room rent", amount: 1650000, category: "rent", day: 1 },
    {
      description: "Washing machine EMI",
      amount: 2200000,
      category: "emi",
      day: 3,
    },
    {
      description: "DMart grocery run",
      amount: 600000,
      category: "groceries",
      day: 5,
    },
    {
      description: "Vegetables · week 1",
      amount: 55000,
      category: "vegetables",
      day: 6,
    },
    {
      description: "Vegetables · week 2",
      amount: 62000,
      category: "vegetables",
      day: 10,
    },
    {
      description: "Vegetables · week 3",
      amount: 51000,
      category: "vegetables",
      day: 14,
    },
    {
      description: "Vegetables · week 4",
      amount: 58000,
      category: "vegetables",
      day: 18,
    },
    {
      description: "Chicken & eggs",
      amount: 220000,
      category: "poultry",
      day: 19,
    },
    {
      description: "Electricity bill",
      amount: 300000,
      category: "utilities",
      day: 19,
    },
    {
      description: "Home internet",
      amount: 100000,
      category: "internet",
      day: 20,
    },
  ];
  // Sample dates stay in the active month and never lie in the future.
  const date = (day: number) =>
    new Date(
      now.getFullYear(),
      now.getMonth(),
      Math.min(day, now.getDate()),
      12,
    ).toISOString();
  definitions.forEach((item) => {
    const expense = useExpenseStore.getState().addExpense({
      roomId: room.id,
      ...item,
      paidBy: people[0].id,
      splitBetween: people.map((member) => member.id),
    });
    useExpenseStore.setState((state) => ({
      expenses: state.expenses.map((record) =>
        record.id === expense.id
          ? { ...record, createdAt: date(item.day) }
          : record,
      ),
    }));
  });
  const amounts = [900000, 800000, 1000000, 900000, 900000, 900000];
  people.forEach((member, index) => {
    const contribution = useDashboardStore.getState().addContribution({
      roomId: room.id,
      memberId: member.id,
      amount: amounts[index],
      period: monthKey(now),
    });
    useDashboardStore.setState((state) => ({
      contributions: state.contributions.map((record) =>
        record.id === contribution.id
          ? { ...record, createdAt: date(2 + index) }
          : record,
      ),
    }));
  });
  useDashboardStore.getState().setPlan({
    roomId: room.id,
    period: monthKey(now),
    nextMonthBudget: 5400000,
  });
  for (const [index, title] of [
    "Water & maintenance",
    "Gas refill",
  ].entries()) {
    const due = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate() + 4 + index * 3,
      12,
    );
    useDashboardStore.getState().addBill({
      id: `${room.id}-bill-${index}`,
      roomId: room.id,
      title,
      amount: index === 0 ? 75000 : 110000,
      dueAt: due.toISOString(),
    });
  }
  useDashboardStore.getState().markSampleRoom(room.id);
  return room.id;
}
