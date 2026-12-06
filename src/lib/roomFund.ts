import type { Expense } from "@/types/expense";
import type { Reimbursement } from "@/types/reimbursement";

export function reimbursementRemaining(
  expense: Expense,
  records: readonly Reimbursement[],
) {
  if (expense.fundingSource !== "member") return 0;
  return Math.max(
    0,
    expense.amount -
      records
        .filter(
          (item) =>
            item.roomId === expense.roomId && item.expenseId === expense.id,
        )
        .reduce((sum, item) => sum + item.amount, 0),
  );
}

/** Reimbursements move cash and clear a liability; they never add spending. */
export function roomFundPosition(
  expenses: readonly Expense[],
  collected: number,
  records: readonly Reimbursement[],
) {
  const personallyPaid = expenses
    .filter((item) => item.fundingSource === "member")
    .reduce((sum, item) => sum + item.amount, 0);
  const roomPaid = expenses
    .filter((item) => item.fundingSource !== "member")
    .reduce((sum, item) => sum + item.amount, 0);
  const reimbursed = records.reduce((sum, item) => sum + item.amount, 0);
  return {
    cashBalance: collected - roomPaid - reimbursed,
    reimbursementDue: personallyPaid - reimbursed,
  };
}
