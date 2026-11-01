import type { Category } from "@/constants/categories";
import { categoryLabels, monthKey } from "@/features/dashboard/calculations";
import type { Expense } from "@/types/expense";
import type { Room } from "@/types/room";

export function expenseHistory(
  room: Room,
  allExpenses: readonly Expense[],
  period: string,
  category: Category | "all",
  query: string,
) {
  const periodExpenses = allExpenses.filter(
    (expense) =>
      expense.roomId === room.id &&
      (period === "all" || monthKey(new Date(expense.createdAt)) === period),
  );
  const search = query.trim().toLocaleLowerCase();
  const members = new Map(
    room.members.map((member) => [member.id, member.name]),
  );
  const expenses = periodExpenses
    .filter((expense) => {
      const text =
        `${expense.description} ${members.get(expense.paidBy) ?? ""} ${categoryLabels[expense.category]}`.toLocaleLowerCase();
      return (
        (category === "all" || expense.category === category) &&
        (!search || text.includes(search))
      );
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  const totals = new Map<Category, number>();
  for (const expense of periodExpenses)
    totals.set(
      expense.category,
      (totals.get(expense.category) ?? 0) + expense.amount,
    );
  const topCategory = [...totals].sort((a, b) => b[1] - a[1])[0]?.[0];
  return {
    expenses,
    total: periodExpenses.reduce((sum, expense) => sum + expense.amount, 0),
    count: periodExpenses.length,
    topCategory,
  };
}
