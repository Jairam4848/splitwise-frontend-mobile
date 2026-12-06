import { createRoomSchema, nameSchema } from "@/lib/validation";

export const createRoomFormSchema = createRoomSchema.extend({
  ownerName: nameSchema,
});
