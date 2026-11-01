import { z } from "zod";
import { parseCurrency } from "@/lib/currency";
import { createExpenseSchema } from "@/lib/validation";

export const expenseFormSchema = createExpenseSchema.extend({
  amount: z.string().transform((value, ctx) => {
    try {
      return parseCurrency(value);
    } catch (error) {
      ctx.addIssue({
        code: "custom",
        message:
          error instanceof Error ? error.message : "Enter a valid amount",
      });
      return z.NEVER;
    }
  }),
  paidBy: z.string().min(1, "Choose who paid"),
  splitBetween: createExpenseSchema.shape.splitBetween.min(
    1,
    "Select at least one roommate",
  ),
});
