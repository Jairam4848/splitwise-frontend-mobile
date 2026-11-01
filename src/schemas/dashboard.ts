import { z } from "zod";
import { amountSchema, idSchema } from "@/lib/validation";

export const periodSchema = z
  .string()
  .regex(/^\d{4}-(0[1-9]|1[0-2])$/, "Choose a valid month");
export const contributionInputSchema = z.object({
  roomId: idSchema,
  memberId: idSchema,
  amount: amountSchema,
  period: periodSchema,
});
export const contributionSchema = contributionInputSchema.extend({
  id: idSchema,
  createdAt: z.iso.datetime(),
});
export const roomPlanSchema = z.object({
  roomId: idSchema,
  period: periodSchema,
  nextMonthBudget: amountSchema,
});
export const scheduledBillSchema = z.object({
  id: idSchema,
  roomId: idSchema,
  title: z.string().trim().min(1).max(100),
  amount: amountSchema,
  dueAt: z.iso.datetime(),
});

export type ContributionInput = z.infer<typeof contributionInputSchema>;
export type Contribution = z.infer<typeof contributionSchema>;
export type RoomPlan = z.infer<typeof roomPlanSchema>;
export type ScheduledBill = z.infer<typeof scheduledBillSchema>;
