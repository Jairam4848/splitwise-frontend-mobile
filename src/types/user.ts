import type { z } from "zod";
import type { userSchema } from "@/lib/validation";

export type User = z.infer<typeof userSchema>;
