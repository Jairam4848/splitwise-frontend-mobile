import { create } from "zustand";
import { createId } from "@/lib/id";
import { createExpenseSchema, createPaymentSchema } from "@/lib/validation";
import { useRoomStore } from "@/store/roomStore";
import { requireRoomMaintainer } from "@/lib/roomPermissions";
import { reimbursementRemaining } from "@/lib/roomFund";
import {
  reimbursementInputSchema,
  reimbursementSchema,
} from "@/schemas/reimbursement";
import type { Reimbursement, ReimbursementInput } from "@/types/reimbursement";
import type { CreateExpenseInput, Expense } from "@/types/expense";
import type { CreatePaymentInput, Payment } from "@/types/payment";

function assertMembers(roomId: string, memberIds: string[]) {
  const room = useRoomStore.getState().rooms.find((item) => item.id === roomId);
  if (!room) throw new Error("Room not found");
  if (
    memberIds.some((id) => !room.members.some((member) => member.id === id))
  ) {
    throw new Error("Select members belonging to this room");
  }
}

type ExpenseState = {
  expenses: Expense[];
  payments: Payment[];
  reimbursements: Reimbursement[];
  recordReimbursement: (input: ReimbursementInput) => Reimbursement;
  addExpense: (
    input: CreateExpenseInput,
    options?: { alreadyReimbursed: boolean },
  ) => Expense;
  addPayment: (input: CreatePaymentInput) => Payment;
  reset: () => void;
};

export const useExpenseStore = create<ExpenseState>()((set, get) => ({
  expenses: [],
  payments: [],
  reimbursements: [],
  recordReimbursement: (input) => {
    const data = reimbursementInputSchema.parse(input);
    const room = useRoomStore
      .getState()
      .rooms.find((item) => item.id === data.roomId);
    if (!room) throw new Error("Room not found");
    requireRoomMaintainer(room);
    const expense = get().expenses.find(
      (item) => item.id === data.expenseId && item.roomId === data.roomId,
    );
    if (!expense || expense.fundingSource !== "member")
      throw new Error("Choose an expense paid personally by a roommate");
    const remaining = reimbursementRemaining(expense, get().reimbursements);
    if (data.amount > remaining)
      throw new Error(
        "This exceeds the amount still owed. Check the latest remaining balance.",
      );
    const record = reimbursementSchema.parse({
      ...data,
      id: createId("reimbursement"),
      memberId: expense.paidBy,
      recordedBy: room.maintainerId ?? room.members[0].id,
      createdAt: new Date().toISOString(),
    });
    set((state) => ({ reimbursements: [...state.reimbursements, record] }));
    return record;
  },
  addExpense: (input, options) => {
    const data = createExpenseSchema.parse(input);
    assertMembers(data.roomId, [data.paidBy, ...data.splitBetween]);
    const expense = {
      ...data,
      id: createId("expense"),
      createdAt: new Date().toISOString(),
    };
    let reimbursement: Reimbursement | undefined;
    if (options?.alreadyReimbursed) {
      if (data.fundingSource !== "member")
        throw new Error(
          "Only a personally paid purchase can be marked as reimbursed",
        );
      const room = useRoomStore
        .getState()
        .rooms.find((item) => item.id === data.roomId);
      if (!room) throw new Error("Room not found");
      requireRoomMaintainer(room);
      reimbursement = reimbursementSchema.parse({
        id: createId("reimbursement"),
        roomId: data.roomId,
        expenseId: expense.id,
        memberId: data.paidBy,
        recordedBy: room.maintainerId ?? room.members[0].id,
        amount: expense.amount,
        createdAt: expense.createdAt,
      });
    }
    // Save the bill and its completed refund together, after all validation.
    set((state) => ({
      expenses: [...state.expenses, expense],
      reimbursements: reimbursement
        ? [...state.reimbursements, reimbursement]
        : state.reimbursements,
    }));
    return expense;
  },
  addPayment: (input) => {
    const data = createPaymentSchema.parse(input);
    assertMembers(data.roomId, [data.fromMemberId, data.toMemberId]);
    const payment = {
      ...data,
      id: createId("payment"),
      createdAt: new Date().toISOString(),
    };
    set((state) => ({ payments: [...state.payments, payment] }));
    return payment;
  },
  reset: () => set({ expenses: [], payments: [], reimbursements: [] }),
}));
