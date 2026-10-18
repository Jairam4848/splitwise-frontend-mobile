import type { z } from "zod";
import type { createExpenseSchema, expenseSchema } from "@/lib/validation";

export type Expense = z.infer<typeof expenseSchema>;
export type CreateExpenseInput = z.infer<typeof createExpenseSchema>;
