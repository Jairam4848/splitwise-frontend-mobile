import { z } from "zod";

import { CATEGORIES } from "@/constants/categories";
import { CURRENCIES, MAX_AMOUNT_MINOR } from "@/constants/config";

export const idSchema = z.string().trim().min(1);
export const nameSchema = z
  .string()
  .trim()
  .min(1, "Enter a name")
  .min(2, "Use at least 2 characters")
  .max(80, "Use no more than 80 characters");
export const emailSchema = z
  .string()
  .trim()
  .min(1, "Enter your email address")
  .toLowerCase()
  .pipe(z.email("Enter a valid email address"));
export const passwordSchema = z
  .string()
  .min(1, "Enter your password")
  .min(8, "Use at least 8 characters")
  .max(128, "Use no more than 128 characters")
  .refine((value) => value.trim().length > 0, "Password cannot be only spaces");
export const currencySchema = z.enum(CURRENCIES);
export const amountSchema = z.number().int().positive().max(MAX_AMOUNT_MINOR);
export const userSchema = z.object({
  id: idSchema,
  name: nameSchema,
  email: emailSchema,
});
export const memberSchema = z.object({ id: idSchema, name: nameSchema });
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
export const signupSchema = loginSchema.extend({ name: nameSchema });
export const forgotPasswordSchema = z.object({ email: emailSchema });
export const createRoomSchema = z.object({
  name: nameSchema,
  currency: currencySchema,
});
export const roomSchema = createRoomSchema.extend({
  id: idSchema,
  maintainerId: idSchema.optional(),
  members: z
    .array(memberSchema)
    .min(1)
    .refine(
      (members) =>
        new Set(members.map((member) => member.id)).size === members.length,
      "Member IDs must be unique",
    ),
  createdAt: z.iso.datetime(),
});
export const createExpenseSchema = z.object({
  roomId: idSchema,
  fundingSource: z.enum(["room-fund", "member"]).optional(),
  description: z.string().trim().min(1, "Enter a description").max(200),
  amount: amountSchema,
  paidBy: idSchema,
  splitBetween: z
    .array(idSchema)
    .min(1)
    .refine(
      (ids) => new Set(ids).size === ids.length,
      "Each member can appear only once",
    ),
  category: z.enum(CATEGORIES),
});
export const expenseSchema = createExpenseSchema.extend({
  id: idSchema,
  createdAt: z.iso.datetime(),
});
export const createPaymentSchema = z
  .object({
    roomId: idSchema,
    fromMemberId: idSchema,
    toMemberId: idSchema,
    amount: amountSchema,
  })
  .refine((payment) => payment.fromMemberId !== payment.toMemberId, {
    message: "Choose two different members",
    path: ["toMemberId"],
  });
export const paymentSchema = createPaymentSchema.safeExtend({
  id: idSchema,
  createdAt: z.iso.datetime(),
});

export function validationMessage(error: unknown): string {
  if (error instanceof z.ZodError)
    return error.issues[0]?.message ?? "Check your input";
  return error instanceof Error ? error.message : "Something went wrong";
}
