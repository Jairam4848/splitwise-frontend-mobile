import { useState } from "react";
import { splitAmount } from "@/lib/calculations";
import { expenseFormSchema } from "@/schemas/expenseForm";
import { useExpenseStore } from "@/store/expenseStore";
import { useToastStore } from "@/store/toastStore";
import type { ExpenseFormErrors, ExpenseFormValues } from "@/types/expense";
import type { Room } from "@/types/room";

export function useExpenseForm(room: Room) {
  const [form, setForm] = useState<ExpenseFormValues>({
    roomId: room.id,
    fundingSource: "room-fund",
    description: "",
    amount: "",
    paidBy: room.members[0]?.id ?? "",
    category: "other",
    splitBetween: room.members.map((member) => member.id),
  });
  const [errors, setErrors] = useState<ExpenseFormErrors>({});
  const [alreadyReimbursed, setAlreadyReimbursed] = useState(false);

  function change<K extends keyof ExpenseFormValues>(
    field: K,
    value: ExpenseFormValues[K],
  ) {
    setForm((current) => ({ ...current, [field]: value }));
    if (field === "fundingSource" || field === "paidBy" || field === "amount")
      setAlreadyReimbursed(false);
    const result = expenseFormSchema.shape[field].safeParse(value);
    setErrors((current) => ({
      ...current,
      form: undefined,
      [field]: result.success ? undefined : result.error.issues[0]?.message,
    }));
  }

  function toggleMember(id: string) {
    change(
      "splitBetween",
      form.splitBetween.includes(id)
        ? form.splitBetween.filter((memberId) => memberId !== id)
        : [...form.splitBetween, id],
    );
  }

  const amountResult = expenseFormSchema.shape.amount.safeParse(form.amount);
  const shares =
    amountResult.success && form.splitBetween.length > 0
      ? splitAmount(amountResult.data, form.splitBetween)
      : {};

  function save(): ExpenseFormErrors | null {
    const result = expenseFormSchema.safeParse(form);
    if (!result.success) {
      const nextErrors: ExpenseFormErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as keyof ExpenseFormValues;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return nextErrors;
    }
    try {
      useExpenseStore.getState().addExpense(result.data, { alreadyReimbursed });
      setForm((current) => ({ ...current, amount: "", description: "" }));
      setErrors({});
      setAlreadyReimbursed(false);
      useToastStore
        .getState()
        .show(
          alreadyReimbursed
            ? "Purchase and completed reimbursement recorded. Bill counted once."
            : "Expense added. Your room balances are updated.",
        );
      return null;
    } catch (error) {
      const nextErrors = {
        form:
          error instanceof Error
            ? error.message
            : "Could not save this expense",
      };
      setErrors(nextErrors);
      return nextErrors;
    }
  }

  return {
    form,
    errors,
    shares,
    change,
    toggleMember,
    save,
    alreadyReimbursed,
    setAlreadyReimbursed,
  };
}
