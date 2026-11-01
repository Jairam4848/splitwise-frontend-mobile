import type { z } from "zod";
import type { createExpenseSchema, expenseSchema } from "@/lib/validation";
import type { expenseFormSchema } from "@/schemas/expenseForm";

export type Expense = z.infer<typeof expenseSchema>;
export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
export type ExpenseFormValues = z.input<typeof expenseFormSchema>;
export type ExpenseFormErrors = Partial<
  Record<keyof ExpenseFormValues | "form", string>
>;
