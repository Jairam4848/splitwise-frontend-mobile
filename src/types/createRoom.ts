import type { z } from "zod";
import type { createRoomFormSchema } from "@/schemas/createRoom";

export type CreateRoomFormValues = z.infer<typeof createRoomFormSchema>;
export type CreateRoomFormErrors = Partial<
  Record<keyof CreateRoomFormValues | "form", string>
>;
