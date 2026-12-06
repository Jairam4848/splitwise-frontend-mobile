import { splitAmount } from "@/lib/calculations";
import { roomFundPosition } from "@/lib/roomFund";
import type { Reimbursement } from "@/types/reimbursement";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";
import type {
  Contribution,
  RoomPlan,
  MonthlyBudget,
} from "@/schemas/dashboard";

export function monthKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

export function periodDate(period: string): Date {
  const [year, month] = period.split("-").map(Number);
  return new Date(year, month - 1, 1, 12);
}

export function shiftMonth(period: string, offset: number): string {
  const date = periodDate(period);
  date.setMonth(date.getMonth() + offset);
  return monthKey(date);
}

export function monthLabel(period: string, short = false): string {
  return periodDate(period).toLocaleDateString("en-IN", {
    month: short ? "short" : "long",
    year: "numeric",
  });
}

export const categoryLabels: Record<string, string> = {
  food: "Food",
  rent: "Rent",
  travel: "Travel",
  utilities: "Utilities",
  shopping: "Shopping",
  other: "Other",
  groceries: "Groceries",
  vegetables: "Vegetables",
  poultry: "Chicken & eggs",
  emi: "EMI",
  internet: "Internet",
};

/** Collections and person-to-person settlements are separate ledgers. */
export function dashboardSummary(
  room: Room,
  allExpenses: readonly Expense[],
  allContributions: readonly Contribution[],
  period: string,
  plan?: RoomPlan,
  budgets: readonly MonthlyBudget[] = [],
  allReimbursements: readonly Reimbursement[] = [],
) {
  const openingBalance =
    allContributions
      .filter((item) => item.roomId === room.id && item.period < period)
      .reduce((sum, item) => sum + item.amount, 0) -
    allExpenses
      .filter(
        (item) =>
          item.roomId === room.id &&
          monthKey(new Date(item.createdAt)) < period,
      )
      .reduce((sum, item) => sum + item.amount, 0);
  const budget = budgets.find(
    (item) => item.roomId === room.id && item.period === period,
  );
  const collectionTarget = budget
    ? Math.max(0, budget.amount - openingBalance)
    : null;
  const targets =
    budget && collectionTarget !== null && collectionTarget > 0
      ? splitAmount(collectionTarget, budget.memberIds)
      : {};
  const expenses = allExpenses.filter(
    (item) =>
      item.roomId === room.id && monthKey(new Date(item.createdAt)) === period,
  );
  const contributions = allContributions.filter(
    (item) => item.roomId === room.id && item.period === period,
  );
  const spent = expenses.reduce((total, item) => total + item.amount, 0);
  const collected = contributions.reduce(
    (total, item) => total + item.amount,
    0,
  );
  const shares: Record<string, number> = Object.fromEntries(
    room.members.map((member) => [member.id, 0]),
  );
  for (const expense of expenses) {
    for (const [id, amount] of Object.entries(
      splitAmount(expense.amount, expense.splitBetween),
    )) {
      shares[id] = (shares[id] ?? 0) + amount;
    }
  }
  const members = room.members.map((member) => {
    const paid = contributions
      .filter((item) => item.memberId === member.id)
      .reduce((total, item) => total + item.amount, 0);
    const expenseShare = shares[member.id] ?? 0;
    const required = budget ? (targets[member.id] ?? 0) : expenseShare;
    const remaining = required - paid;
    const status =
      remaining < 0
        ? "Extra"
        : remaining === 0
          ? required === 0
            ? "No share yet"
            : "Paid"
          : paid > 0
            ? "Partial"
            : "Pending";
    return { ...member, required, expenseShare, paid, remaining, status };
  });
  const categories = Object.entries(
    expenses.reduce<Record<string, number>>((totals, item) => {
      totals[item.category] = (totals[item.category] ?? 0) + item.amount;
      return totals;
    }, {}),
  )
    .map(([key, amount]) => ({
      key,
      label: categoryLabels[key] ?? key,
      amount,
    }))
    .sort((a, b) => b.amount - a.amount);
  const weekly = [0, 0, 0, 0, 0];
  for (const expense of expenses)
    weekly[
      Math.min(4, Math.floor((new Date(expense.createdAt).getDate() - 1) / 7))
    ] += expense.amount;
  const balance = openingBalance + collected - spent;
  const position = roomFundPosition(
    allExpenses.filter(
      (item) =>
        item.roomId === room.id && monthKey(new Date(item.createdAt)) <= period,
    ),
    allContributions
      .filter((item) => item.roomId === room.id && item.period <= period)
      .reduce((sum, item) => sum + item.amount, 0),
    allReimbursements.filter(
      (item) =>
        item.roomId === room.id && monthKey(new Date(item.createdAt)) <= period,
    ),
  );
  const nextBudget = budgets.find(
    (item) => item.roomId === room.id && item.period === shiftMonth(period, 1),
  );
  const forecast =
    nextBudget?.amount ??
    (plan?.roomId === room.id && plan.period === period
      ? plan.nextMonthBudget
      : (budget?.amount ?? null));
  return {
    expenses,
    contributions,
    spent,
    collected,
    balance,
    ...position,
    openingBalance,
    monthlyBudget: budget?.amount ?? null,
    collectionTarget,
    targetMemberIds: budget?.memberIds ?? [],
    members,
    categories,
    weekly,
    pending: members.reduce(
      (total, member) => total + Math.max(0, member.remaining),
      0,
    ),
    pendingCount: members.filter((member) => member.remaining > 0).length,
    paidCount: members.filter(
      (member) => member.required > 0 && member.remaining <= 0,
    ).length,
    forecast,
    nextContribution:
      forecast === null
        ? null
        : Math.ceil(
            Math.max(0, forecast - balance) /
              (nextBudget?.memberIds.length ?? room.members.length),
          ),
  };
}

export type DashboardSummary = ReturnType<typeof dashboardSummary>;
