import type { Expense } from "@/types/expense";
import type { Payment, Settlement } from "@/types/payment";
import type { Member } from "@/types/room";

export function splitAmount(
  amount: number,
  memberIds: readonly string[],
): Record<string, number> {
  if (
    !Number.isSafeInteger(amount) ||
    amount <= 0 ||
    memberIds.length === 0 ||
    new Set(memberIds).size !== memberIds.length ||
    memberIds.some((id) => !id.trim())
  ) {
    throw new Error(
      "A split needs a positive integer amount and unique members",
    );
  }
  const share = Math.floor(amount / memberIds.length);
  const remainder = amount % memberIds.length;
  return Object.fromEntries(
    memberIds.map((id, index) => [id, share + (index < remainder ? 1 : 0)]),
  );
}

/** Positive balances receive money; negative balances owe money. Pass one room's records. */
export function calculateBalances(
  members: readonly Member[],
  expenses: readonly Expense[],
  payments: readonly Payment[] = [],
): Record<string, number> {
  const balances: Record<string, number> = Object.fromEntries(
    members.map((member) => [member.id, 0]),
  );
  const adjust = (id: string, amount: number) => {
    if (!Object.hasOwn(balances, id))
      throw new Error("Record references an unknown member");
    balances[id] += amount;
  };
  for (const expense of expenses) {
    if (expense.fundingSource) continue;
    adjust(expense.paidBy, expense.amount);
    for (const [id, share] of Object.entries(
      splitAmount(expense.amount, expense.splitBetween),
    )) {
      adjust(id, -share);
    }
  }
  for (const payment of payments) {
    adjust(payment.fromMemberId, payment.amount);
    adjust(payment.toMemberId, -payment.amount);
  }
  return balances;
}

export function calculateSettlements(
  balances: Record<string, number>,
): Settlement[] {
  const entries = Object.entries(balances);
  if (
    entries.some(([, amount]) => !Number.isSafeInteger(amount)) ||
    entries.reduce((total, [, amount]) => total + amount, 0) !== 0
  ) {
    throw new Error("Balances must be integer minor units and sum to zero");
  }
  const creditors = entries
    .filter(([, amount]) => amount > 0)
    .map(([id, amount]) => ({ id, amount }));
  const debtors = entries
    .filter(([, amount]) => amount < 0)
    .map(([id, amount]) => ({ id, amount: -amount }));
  const settlements: Settlement[] = [];
  let creditorIndex = 0;
  let debtorIndex = 0;
  while (creditorIndex < creditors.length && debtorIndex < debtors.length) {
    const creditor = creditors[creditorIndex];
    const debtor = debtors[debtorIndex];
    const amount = Math.min(creditor.amount, debtor.amount);
    settlements.push({
      fromMemberId: debtor.id,
      toMemberId: creditor.id,
      amount,
    });
    creditor.amount -= amount;
    debtor.amount -= amount;
    if (creditor.amount === 0) creditorIndex += 1;
    if (debtor.amount === 0) debtorIndex += 1;
  }
  return settlements;
}
