import { z } from "zod";
import { amountSchema, idSchema } from "@/lib/validation";

export const reimbursementInputSchema = z.object({
  roomId: idSchema,
  expenseId: idSchema,
  amount: amountSchema,
});
export const reimbursementSchema = reimbursementInputSchema.extend({
  id: idSchema,
  memberId: idSchema,
  recordedBy: idSchema,
  createdAt: z.iso.datetime(),
});
