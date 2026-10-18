import type { z } from "zod";
import type { createPaymentSchema, paymentSchema } from "@/lib/validation";

export type Payment = z.infer<typeof paymentSchema>;
export type CreatePaymentInput = z.infer<typeof createPaymentSchema>;
export type Settlement = Pick<
  Payment,
  "fromMemberId" | "toMemberId" | "amount"
>;
