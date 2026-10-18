import type { z } from "zod";
import type {
  createRoomSchema,
  memberSchema,
  roomSchema,
} from "@/lib/validation";

export type Room = z.infer<typeof roomSchema>;
export type Member = z.infer<typeof memberSchema>;
export type CreateRoomInput = z.infer<typeof createRoomSchema>;
export type Currency = Room["currency"];
