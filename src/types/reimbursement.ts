import type { z } from "zod";
import type {
  reimbursementInputSchema,
  reimbursementSchema,
} from "@/schemas/reimbursement";

export type ReimbursementInput = z.infer<typeof reimbursementInputSchema>;
export type Reimbursement = z.infer<typeof reimbursementSchema>;
